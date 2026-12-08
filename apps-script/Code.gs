/** @OnlyCurrentDoc */

/*
 * 31 Cafe & Collectibles Official Launch: RSVPs and Guess the Pokémon entries
 * ===========================================================================
 *
 * The launch page sends every RSVP and every guess here, and this script writes each one as a
 * row in this Google Sheet. It also adds a "31 Launch" menu to the sheet: Set up sheet, Check
 * answers, Pick the 12 winners and Next in line. Only people you share the sheet with can see
 * the entries.
 *
 * SET UP (once, about 5 minutes)
 *
 *  1. Create a Google Sheet (for example "31 Launch entries") with the Google account that
 *     should own the entries.
 *  2. In the sheet: Extensions > Apps Script. Delete everything in Code.gs, paste this whole
 *     file, and click Save (the disk icon).
 *  3. Make a password for the website to use: at least 32 random letters and numbers (a
 *     password manager can make one). Keep it private.
 *     In Apps Script: Project Settings (the gear on the left) > Script Properties > Add script
 *     property. Property: SHARED_SECRET   Value: the password. Click Save script properties.
 *  4. Back in the Editor (the < > icon on the left), choose "setup" in the function list in the
 *     toolbar and click Run. Google asks you to authorise the script: pick your account, then
 *     Allow. (If it says "Google hasn't verified this app", click Advanced, then "Go to ...":
 *     it is your own script, and it can only open this one spreadsheet.)
 *     The sheet now has three tabs: RSVPs, Guesses and Settings.
 *  5. Deploy > New deployment > Select type (the gear) > Web app, then:
 *       Description:     Launch page
 *       Execute as:      Me
 *       Who has access:  Anyone
 *     Click Deploy, and copy the Web app URL (it ends in /exec).
 *  6. In Vercel: the project > Settings > Environment Variables. Add both, for Production and
 *     Preview:
 *       SHEETS_WEBHOOK_URL      the Web app URL from step 5
 *       SHEETS_WEBHOOK_SECRET   the password from step 3
 *     Then redeploy (Deployments > the latest one > Redeploy). For localhost, put the same two
 *     lines in web/.env.local and restart npm run dev.
 *  7. Check it: open the Web app URL in a browser. It shows {"ok":true,...,"secretSet":true}.
 *     Send a test RSVP from the page, look for the row in RSVPs, then delete that row.
 *  8. Reload the sheet to see the "31 Launch" menu.
 *
 * ON THE DAY
 *  - RSVPs and Guesses fill in on their own, newest at the bottom, in Malaysia time.
 *  - Settings tab: type the correct answer in A2. Other names or spellings to accept go in B2,
 *    separated by commas. Capitals, accents, spaces and punctuation never matter.
 *  - 31 Launch > Check answers writes Yes or No in the Correct column of every guess. Guesses
 *    that arrive once A2 is set get Yes or No straight away.
 *  - Before picking: delete the test guesses (Name ends "(delete me)"). Guesses sent on
 *    6 December before the picture went up (about 9:45am to 2:35pm) were made at a "?" tile.
 *    If 31 says they can't win, type Before picture in their Winner cells first.
 *  - 31 Launch > Pick the 12 winners marks the 12 fastest correct guesses sent by 11:59pm on
 *    Friday 11 December: Winner 1 to Winner 12 in the Winner column, in order of Submitted at
 *    (when two times are equal, the row nearer the top goes first). It checks the answers
 *    first and asks before it writes. Running it again never marks anyone twice: anyone already
 *    marked keeps their place, and only places still free are filled.
 *  - If a winner isn't in store, type Not in store in their Winner cell, then run 31 Launch >
 *    Next in line. It gives that place (Winner 3, say) to the next fastest correct guess and
 *    shows the name and mobile. Anything typed in a Winner cell keeps that guess out of the
 *    winners; only "Winner 1" to "Winner 12" hold a place.
 *  - To accept another spelling later, add it to B2 and run Check answers again. Check answers
 *    rewrites the whole Correct column, so change B2 rather than a Correct cell.
 *  - If you change A2 or B2 after picking, the winners already marked stay as they are, so they
 *    may no longer be the 12 fastest correct guesses (Pick and Next in line say so). Clear every
 *    "Winner 1" to "Winner 12" cell in the Winner column (keep Not in store), then run Pick the
 *    12 winners again.
 *  - Sorting or filtering the tabs is fine. Keep the header row (row 1) as it is; extra columns
 *    of your own to the right are fine too.
 *
 * CHANGING THIS SCRIPT LATER
 *   Paste the new version and Save, then Deploy > Manage deployments > the pencil (Edit) >
 *   Version: New version > Deploy. The URL stays the same. (Deploy > New deployment would make
 *   a new URL, and Vercel would need it.)
 *   A change to the menu or the Settings tab only (as in the 8 December update) needs only
 *   Save, then reload the sheet and run 31 Launch > Set up sheet. The web app keeps its
 *   deployment.
 *
 * HOW IT WORKS (for developers)
 *   doPost(e) takes JSON { secret, kind: "rsvp" | "guess", submissionId, name, phone, email,
 *   people? , answer? }, checks secret against the SHARED_SECRET script property, takes the
 *   script lock, then answers { ok: true, result: "created" | "replayed" | "duplicate" } or
 *   { ok: false, error: "unauthorized" | "invalid" | "server" }.
 *     replayed:  that submissionId is already in the tab (a retry), nothing is added
 *     duplicate: that mobile number or email (any capitals) is already in the tab, nothing is added
 *   Values that a spreadsheet would read as a formula (= + - @ at the start) are stored with a
 *   leading apostrophe; Mobile and Submission ID cells are plain text, so +60... stays as typed.
 *   doGet() answers a small health check with no entries in it.
 *   Pick the 12 winners and Next in line check the answers first, then write only Winner cells.
 *   A guess can win when its Correct cell is Yes, its Winner cell is empty and its Submitted at
 *   is a date before GUESS_DEADLINE plus STAMP_GRACE_MS (Submitted at is when this script wrote
 *   the row, a few seconds after the website took the guess; GUESS_DEADLINE is the website's
 *   submissionWindows.guess in src/content/forms.ts: keep the two the same).
 */

var VERSION = 1;
var TIME_ZONE = 'Asia/Kuala_Lumpur';
/** How "Submitted at" shows in the sheet (spreadsheet number format) */
var STAMP_FORMAT = 'yyyy-mm-dd hh:mm:ss';
/**
 * Guesses close at midnight going into Saturday 12 December, Malaysia time: a guess sent up to
 * 11:59pm on Friday 11 December can win. The same time as submissionWindows.guess on the
 * website, which takes no guess from this moment on. See STAMP_GRACE_MS for how the sheet's own
 * time is read.
 */
var GUESS_DEADLINE = Date.parse('2026-12-12T00:00:00+08:00');
/**
 * Submitted at is written when this script saves a guess, a few seconds after the website took it
 * (the trip to Google, the wait for the lock, the duplicate check). The website takes no guess at
 * or after GUESS_DEADLINE, so a guess it took at 11:59:59pm can still be stamped just after
 * midnight. A guess stamped less than this long after GUESS_DEADLINE can still win. (The website
 * gives up on the sheet after 10s: SHEETS_TIMEOUT_MS in src/lib/submissions/sheets.ts.)
 */
var STAMP_GRACE_MS = 60 * 1000;
/**
 * How many guesses win: the 12 fastest correct answers, "Winner 1" to "Winner 12". The menu, its
 * dialogs and the Settings lines have the 12 in their text as well: change them together.
 */
var WINNER_PLACES = 12;
/** How long a post waits for another post to finish writing, in ms */
var LOCK_WAIT_MS = 8000;

var TABS = {
  rsvp: {
    name: 'RSVPs',
    headers: ['Submitted at', 'Name', 'Mobile', 'Email', 'People', 'Submission ID'],
    widths: [150, 200, 140, 240, 70, 290],
  },
  guess: {
    name: 'Guesses',
    headers: ['Submitted at', 'Name', 'Mobile', 'Email', 'Answer', 'Correct', 'Winner', 'Submission ID'],
    widths: [150, 200, 140, 240, 180, 80, 190, 290],
  },
};

var SETTINGS = {
  name: 'Settings',
  headers: ['Correct answer', 'Also accept (comma-separated)'],
  howTo: [
    'How to use this tab',
    'A2: the correct answer. B2: other names or spellings to accept, separated by commas.',
    'Capitals, accents, spaces and punctuation never matter.',
    '31 Launch > Check answers writes Yes or No in the Correct column of the Guesses tab.',
    '31 Launch > Pick the 12 winners marks the 12 fastest correct guesses sent by 11:59pm on Friday 11 December: Winner 1 to Winner 12 in the Winner column. Running it again never marks anyone twice.',
    'If a winner isn’t in store, type Not in store in their Winner cell, then run 31 Launch > Next in line. It marks the next fastest correct guess and shows the name and mobile.',
    'Keep this spreadsheet private: it holds people’s contact details.',
  ],
};

/**
 * How-to lines an earlier version wrote that the current block no longer has (5bc02ab), so Set up
 * sheet can tell them from the team's notes
 */
var OLD_HOW_TO = [
  '31 Launch > Draw a winner picks a random correct guess that has not won yet. Run it once per winner.',
];

/** Columns kept as plain text, so +60123456789 is never read as a number or a formula */
var TEXT_COLUMNS = ['Mobile', 'Submission ID'];
var LIMITS = { nameMin: 2, nameMax: 80, emailMax: 254, answerMax: 60, peopleMin: 1, peopleMax: 6 };
var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
var E164 = /^\+[1-9][0-9]{7,14}$/;
var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ------------------------------------------------------------------------------ web app */

/** Health check: no entries, only whether the script is set up. */
function doGet() {
  var secret = PropertiesService.getScriptProperties().getProperty('SHARED_SECRET');
  return json_({ ok: true, service: '31-launch-submissions', version: VERSION, secretSet: !!secret });
}

/** One RSVP or guess from the launch page. */
function doPost(e) {
  var body = parseBody_(e);
  if (!body) return json_({ ok: false, error: 'invalid' });
  if (!authorised_(body.secret)) return json_({ ok: false, error: 'unauthorized' });
  var entry = readEntry_(body);
  if (!entry) return json_({ ok: false, error: 'invalid' });

  var lock = LockService.getScriptLock();
  if (!lock.tryLock(LOCK_WAIT_MS)) {
    console.error('doPost: the sheet was busy for too long');
    return json_({ ok: false, error: 'server' });
  }
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var tabs = ensureSetup_(ss);
    var result = record_(ss, tabs[entry.kind], entry);
    SpreadsheetApp.flush();
    console.log(entry.kind + ' ' + entry.submissionId + ' ' + result);
    return json_({ ok: true, result: result });
  } catch (err) {
    console.error('doPost failed: ' + (err && err.stack ? err.stack : err));
    return json_({ ok: false, error: 'server' });
  } finally {
    lock.releaseLock();
  }
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

function parseBody_(e) {
  var text = e && e.postData && typeof e.postData.contents === 'string' ? e.postData.contents : '';
  if (!text || text.length > 20000) return null;
  try {
    var body = JSON.parse(text);
    return body && typeof body === 'object' && !Array.isArray(body) ? body : null;
  } catch (err) {
    return null;
  }
}

function authorised_(secret) {
  var expected = PropertiesService.getScriptProperties().getProperty('SHARED_SECRET');
  if (!expected) {
    console.error('SHARED_SECRET is not set: Project Settings > Script Properties (see the top of Code.gs)');
    return false;
  }
  return typeof secret === 'string' && sameText_(secret, expected);
}

/** Compares in constant time for equal lengths */
function sameText_(a, b) {
  if (a.length !== b.length) return false;
  var diff = 0;
  for (var i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** The website has already checked everything; this checks again and returns null if anything is off. */
function readEntry_(body) {
  var kind = body.kind;
  if (kind !== 'rsvp' && kind !== 'guess') return null;
  var submissionId = typeof body.submissionId === 'string' ? body.submissionId.toLowerCase() : '';
  if (!UUID.test(submissionId)) return null;
  var name = clean_(body.name);
  if (length_(name) < LIMITS.nameMin || length_(name) > LIMITS.nameMax) return null;
  var phone = typeof body.phone === 'string' ? body.phone : '';
  if (!E164.test(phone)) return null;
  var email = clean_(body.email).toLowerCase();
  if (email.length > LIMITS.emailMax || !EMAIL.test(email)) return null;

  var entry = { kind: kind, submissionId: submissionId, name: name, phone: phone, email: email };
  if (kind === 'rsvp') {
    var people = body.people;
    if (typeof people !== 'number' || people % 1 !== 0 || people < LIMITS.peopleMin || people > LIMITS.peopleMax) {
      return null;
    }
    entry.people = people;
  } else {
    var answer = clean_(body.answer);
    if (length_(answer) < 1 || length_(answer) > LIMITS.answerMax) return null;
    entry.answer = answer;
  }
  return entry;
}

/** Writes the entry unless it is a retry or a second entry from the same person. */
function record_(ss, tab, entry) {
  var sheet = tab.sheet;
  var columns = tab.columns;
  var lastRow = sheet.getLastRow();
  var width = sheet.getLastColumn();

  if (lastRow > 1) {
    var rows = sheet.getRange(2, 1, lastRow - 1, width).getValues();
    var idAt = columns['Submission ID'] - 1;
    var phoneAt = columns['Mobile'] - 1;
    var emailAt = columns['Email'] - 1;
    var phone = digits_(entry.phone);
    var duplicate = false;
    for (var i = 0; i < rows.length; i++) {
      if (plain_(rows[i][idAt]).toLowerCase() === entry.submissionId) return 'replayed';
      if (digits_(rows[i][phoneAt]) === phone || plain_(rows[i][emailAt]).toLowerCase() === entry.email) {
        duplicate = true;
      }
    }
    if (duplicate) return 'duplicate';
  }

  var row = [];
  for (var c = 0; c < width; c++) row.push('');
  var put = function (header, value) {
    row[columns[header] - 1] = value;
  };
  put('Submitted at', new Date());
  put('Name', safe_(entry.name));
  put('Mobile', entry.phone);
  put('Email', safe_(entry.email));
  put('Submission ID', entry.submissionId);
  if (entry.kind === 'rsvp') {
    put('People', entry.people);
  } else {
    put('Answer', safe_(entry.answer));
    var accepted = acceptedAnswers_(ss);
    if (accepted.length) put('Correct', accepted.indexOf(normalizeAnswer_(entry.answer)) >= 0 ? 'Yes' : 'No');
  }

  var target = lastRow + 1;
  if (target > sheet.getMaxRows()) sheet.insertRowsAfter(sheet.getMaxRows(), 200);
  sheet.getRange(target, columns['Submitted at']).setNumberFormat(STAMP_FORMAT);
  for (var t = 0; t < TEXT_COLUMNS.length; t++) {
    sheet.getRange(target, columns[TEXT_COLUMNS[t]]).setNumberFormat('@');
  }
  sheet.getRange(target, 1, 1, width).setValues([row]);
  return 'created';
}

/* -------------------------------------------------------------------------------- setup */

/** Menu "Set up sheet", or Run in the editor. Safe to run any number of times: it never removes entries. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  ensureSetup_(ss);
  // A new spreadsheet's empty "Sheet1" is not needed
  var blank = ss.getSheetByName('Sheet1');
  if (blank && blank.getLastRow() === 0 && blank.getLastColumn() === 0 && ss.getSheets().length > 1) {
    ss.deleteSheet(blank);
  }
  var secretSet = !!PropertiesService.getScriptProperties().getProperty('SHARED_SECRET');
  // Also run after pasting a new version (to refresh the Settings lines): a deployed web app then
  // needs nothing more, so the message does not send anyone to make a second deployment
  var message = secretSet
    ? 'The RSVPs, Guesses and Settings tabs are ready. If the web app is not deployed yet, the next step is Deploy > New deployment (see the top of Code.gs). If it is, there is nothing else to do.'
    : 'The tabs are ready. Next: add the SHARED_SECRET script property (step 3 at the top of Code.gs).';
  notify_('Sheet set up', message);
}

/** Adds what is missing (tabs, header cells, formats, time zone) and returns { rsvp, guess } as { sheet, columns }. */
function ensureSetup_(ss) {
  if (ss.getSpreadsheetTimeZone() !== TIME_ZONE) ss.setSpreadsheetTimeZone(TIME_ZONE);
  var tabs = { rsvp: ensureTab_(ss, TABS.rsvp), guess: ensureTab_(ss, TABS.guess) };
  ensureSettings_(ss);
  return tabs;
}

function ensureTab_(ss, spec) {
  var sheet = ss.getSheetByName(spec.name);
  var fresh = !sheet;
  if (fresh) sheet = ss.insertSheet(spec.name);
  var columns = headerColumns_(sheet);
  var missing = spec.headers.filter(function (header) {
    return !columns[header];
  });
  if (!missing.length) return { sheet: sheet, columns: columns };

  var next = Object.keys(columns).length ? sheet.getLastColumn() + 1 : 1;
  sheet.getRange(1, next, 1, missing.length).setValues([missing]);
  columns = headerColumns_(sheet);
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight('bold');
  var rows = sheet.getMaxRows() - 1;
  if (rows > 0) {
    sheet.getRange(2, columns['Submitted at'], rows, 1).setNumberFormat(STAMP_FORMAT);
    for (var t = 0; t < TEXT_COLUMNS.length; t++) {
      sheet.getRange(2, columns[TEXT_COLUMNS[t]], rows, 1).setNumberFormat('@');
    }
  }
  if (fresh) {
    for (var w = 0; w < spec.widths.length; w++) sheet.setColumnWidth(w + 1, spec.widths[w]);
  }
  return { sheet: sheet, columns: columns };
}

/**
 * Adds the Settings tab if it is missing, and keeps its how-to lines (A4 down) current. The answer
 * cells A2:B2, the header row and anything else the team typed are never overwritten.
 */
function ensureSettings_(ss) {
  var sheet = ss.getSheetByName(SETTINGS.name);
  if (!sheet) {
    sheet = ss.insertSheet(SETTINGS.name);
    sheet.getRange(1, 1, 1, SETTINGS.headers.length).setValues([SETTINGS.headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);
    sheet.getRange(2, 1, 1, SETTINGS.headers.length).setNumberFormat('@');
    sheet.setColumnWidth(1, 260);
    sheet.setColumnWidth(2, 320);
  }
  writeHowTo_(sheet);
  return sheet;
}

/**
 * Writes SETTINGS.howTo from A4 down, first line bold, when it differs from what is there (so an
 * older script's lines are replaced the next time Set up sheet runs). Only lines this or an
 * earlier version wrote (SETTINGS.howTo, OLD_HOW_TO) are replaced or cleared: a note the team
 * typed where a new line would go moves down with its row (rows are inserted), and one under the
 * block stays where it is. Writes nothing when the lines are current.
 */
function writeHowTo_(sheet) {
  var lines = SETTINGS.howTo;
  var known = lines.concat(OLD_HOW_TO);
  var ours = function (value) {
    return known.indexOf(String(value)) >= 0;
  };
  var read = function () {
    return sheet.getRange(4, 1, Math.max(sheet.getLastRow(), 3 + lines.length) - 3, 1).getValues();
  };
  var current = read();
  for (var r = 0; r < lines.length; r++) {
    if (plain_(current[r][0]) && !ours(current[r][0])) {
      sheet.insertRowsBefore(4 + r, lines.length - r); // a team note where a new line goes: move it down
      current = read();
      break;
    }
  }
  var rows = lines.map(function (line) {
    return [line];
  });
  for (var i = lines.length; i < current.length && ours(current[i][0]); i++) rows.push(['']); // an earlier version's line
  var same = rows.every(function (row, k) {
    return String(current[k][0]) === row[0];
  });
  if (same) return;
  sheet.getRange(4, 1, rows.length, 1).setValues(rows).setFontWeight('normal');
  sheet.getRange(4, 1).setFontWeight('bold');
}

/** { 'Header text': column number } from row 1 */
function headerColumns_(sheet) {
  var columns = {};
  var width = sheet.getLastColumn();
  if (width < 1) return columns;
  var headers = sheet.getRange(1, 1, 1, width).getValues()[0];
  for (var c = 0; c < headers.length; c++) {
    var header = String(headers[c]).trim();
    if (header && !columns[header]) columns[header] = c + 1;
  }
  return columns;
}

/* ------------------------------------------------------------ menu: answers and winners */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('31 Launch')
    .addItem('Set up sheet', 'setup')
    .addSeparator()
    .addItem('Check answers', 'checkAnswers')
    .addItem('Pick the 12 winners', 'pickWinners')
    .addItem('Next in line', 'nextInLine')
    .addToUi();
}

/** Menu "Check answers": Yes or No in Correct for every guess, from Settings A2 and B2. */
function checkAnswers() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var result = withLock_(function () {
    ensureSetup_(ss);
    return markAnswers_(ss);
  });
  if (!result) return notify_('Busy', 'Entries are being saved right now. Try again in a moment.');
  if (!result.answerSet) {
    return notify_('No answer yet', 'Type the correct answer in the Settings tab, cell A2, then run Check answers again.');
  }
  notify_('Answers checked', result.correct + ' of ' + result.total + ' guesses are correct.');
}

/**
 * Menu "Pick the 12 winners": checks the answers, then gives every free place, lowest first, to
 * the fastest correct guess not yet marked. Places already taken stay as they are, so running it
 * again never marks anyone twice; it only fills places that are still free.
 */
function pickWinners() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var ui = SpreadsheetApp.getUi();

  var before = withLock_(function () {
    ensureSetup_(ss);
    var marked = markAnswers_(ss);
    return { answerSet: marked.answerSet, pool: winnerPool_(ss) };
  });
  if (!before) return notify_('Busy', 'Entries are being saved right now. Try again in a moment.');
  if (!before.answerSet) return noAnswer_();
  if (!before.pool.free.length) return allMarked_(recheckNote_(before.pool));
  if (!before.pool.eligible.length) return noneLeft_(before.pool.correct, recheckNote_(before.pool));

  // Ask before taking the lock, so an open dialog never holds up entries
  var count = before.pool.eligible.length;
  var question =
    (count === 1 ? '1 correct guess can win.' : count + ' correct guesses can win.') +
    ' This marks the fastest ones Winner 1 to Winner 12. Anyone already marked keeps their place.';
  if (ui.alert('Pick the 12 winners?', question, ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;

  var done = withLock_(function () {
    var pool = winnerPool_(ss); // again: the sheet may have changed while the dialog was open
    var picks = [];
    for (var i = 0; i < pool.free.length && i < pool.eligible.length; i++) {
      picks.push(markWinner_(pool, pool.free[i], pool.eligible[i]));
    }
    if (picks.length) SpreadsheetApp.flush();
    return {
      picks: picks,
      wasFull: !pool.free.length,
      stillFree: pool.free.length - picks.length,
      correct: pool.correct,
      note: recheckNote_(picks.length ? winnerPool_(ss) : pool), // read after marking
    };
  });
  if (!done) return notify_('Busy', 'Entries are being saved right now. Try again in a moment.');
  if (!done.picks.length) return done.wasFull ? allMarked_(done.note) : noneLeft_(done.correct, done.note);

  var lines = done.picks.map(function (pick) {
    return 'Winner ' + pick.place + ': ' + pick.name + ', ' + pick.phone + ' (row ' + pick.row + ')';
  });
  if (done.stillFree) {
    var free = done.stillFree === 1 ? '1 place is' : done.stillFree + ' places are';
    lines.push('', free + ' still free: every correct guess sent before the deadline is now marked.');
  }
  notify_(done.picks.length === 1 ? '1 winner marked' : done.picks.length + ' winners marked', lines.join('\n') + done.note);
}

/**
 * Menu "Next in line", for a winner who isn't in store: once the team has typed Not in store (or
 * anything else) in that winner's Winner cell, their place is free again. This checks the answers,
 * gives the lowest free place to the fastest correct guess not yet marked, and shows who it is.
 */
function nextInLine() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var result = withLock_(function () {
    ensureSetup_(ss);
    if (!markAnswers_(ss).answerSet) return { answerSet: false };
    var pool = winnerPool_(ss);
    if (!pool.free.length) return { answerSet: true, full: true, note: recheckNote_(pool) };
    if (!pool.eligible.length) return { answerSet: true, correct: pool.correct, note: recheckNote_(pool) };
    var pick = markWinner_(pool, pool.free[0], pool.eligible[0]);
    SpreadsheetApp.flush();
    return { answerSet: true, pick: pick, note: recheckNote_(winnerPool_(ss)) };
  });
  if (!result) return notify_('Busy', 'Entries are being saved right now. Try again in a moment.');
  if (!result.answerSet) return noAnswer_();
  if (result.full) {
    return notify_('All 12 places are filled', 'Type Not in store in the Winner cell of the winner who isn’t here, then run Next in line again.' + result.note);
  }
  if (!result.pick) return noneLeft_(result.correct, result.note);
  notify_('Winner ' + result.pick.place, result.pick.name + '\n' + result.pick.phone + '\nRow ' + result.pick.row + ' in Guesses.' + result.note);
}

/**
 * The Guesses tab as winner places and the guesses that can still take one:
 * - free: the places 1 to 12 that no row holds, lowest first. A row holds place N when its
 *   Winner cell reads exactly "Winner N".
 * - eligible: rows whose Correct is Yes, whose Winner cell is empty and whose Submitted at is a
 *   date before GUESS_DEADLINE + STAMP_GRACE_MS (a guess the website took by 11:59pm can be
 *   stamped a few seconds after midnight), fastest first (equal times: the row nearer the top
 *   first).
 * - correct: the number of correct guesses in time (as for eligible), whatever their Winner cell
 *   says. 0 means no guess matches A2 or B2 yet.
 * - stale: the places held by a row whose Correct is no longer Yes; passedOver: the eligible
 *   guesses sent before the slowest marked winner. Either means A2 or B2 changed after a pick
 *   (see recheckNote_).
 * Any other Winner value, such as Not in store, holds no place but keeps that row out.
 */
function winnerPool_(ss) {
  var sheet = ss.getSheetByName(TABS.guess.name);
  var columns = headerColumns_(sheet);
  var pool = { sheet: sheet, columns: columns, free: [], eligible: [], correct: 0, stale: [], passedOver: [] };
  var taken = {};
  var slowest = -Infinity; // Submitted at of the slowest winner whose answer is still correct
  var lastRow = sheet.getLastRow();
  var rows = lastRow < 2 ? [] : sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getValues();
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    var at = row[columns['Submitted at'] - 1];
    var correct = plain_(row[columns['Correct'] - 1]) === 'Yes';
    var counts = correct && isDate_(at) && at.getTime() < GUESS_DEADLINE + STAMP_GRACE_MS;
    if (counts) pool.correct++;
    var winner = plain_(row[columns['Winner'] - 1]);
    if (winner) {
      var place = placeOf_(winner);
      if (place) taken[place] = true;
      if (place && place <= WINNER_PLACES) {
        if (!correct) pool.stale.push({ row: i + 2, place: place });
        else if (isDate_(at)) slowest = Math.max(slowest, at.getTime());
      }
      continue;
    }
    if (!counts) continue;
    pool.eligible.push({
      row: i + 2,
      at: at.getTime(),
      name: plain_(row[columns['Name'] - 1]),
      phone: plain_(row[columns['Mobile'] - 1]),
    });
  }
  pool.eligible.sort(function (a, b) {
    return a.at - b.at || a.row - b.row;
  });
  for (var n = 1; n <= WINNER_PLACES; n++) {
    if (!taken[n]) pool.free.push(n);
  }
  pool.passedOver = pool.eligible.filter(function (guess) {
    return guess.at < slowest;
  });
  return pool;
}

/**
 * '' when the marked winners still match the answers. Otherwise a paragraph for the end of a
 * dialog: a winner whose answer is no longer correct, or a correct guess sent before a marked
 * winner that holds no place (A2 or B2 changed after the pick, or a Winner cell was cleared).
 */
function recheckNote_(pool) {
  var lines = [];
  var stale = pool.stale.length;
  if (stale === 1) {
    lines.push('Winner ' + pool.stale[0].place + ' (row ' + pool.stale[0].row + ') is no longer a correct answer.');
  } else if (stale) {
    var staleRows = pool.stale.map(function (winner) {
      return winner.row;
    });
    lines.push(stale + ' winners (rows ' + staleRows.join(', ') + ') are no longer correct answers.');
  }
  var count = pool.passedOver.length;
  if (count) {
    var rows = pool.passedOver.map(function (guess) {
      return guess.row;
    });
    var guesses = count === 1 ? '1 correct guess (row ' : count + ' correct guesses (rows ';
    lines.push(guesses + rows.join(', ') + ') sent before a marked winner ' + (count === 1 ? 'has' : 'have') + ' no place.');
  }
  if (!lines.length) return '';
  lines.push('If A2 or B2 changed after the pick: clear every Winner 1 to Winner 12 cell (keep Not in store), then run Pick the 12 winners again.');
  return '\n\n' + lines.join('\n');
}

/** 3 for exactly "Winner 3", 0 for anything else (a number past 12 matches no place either) */
function placeOf_(winner) {
  var match = /^Winner ([1-9][0-9]*)$/.exec(winner);
  return match ? Number(match[1]) : 0;
}

/** Writes "Winner N" in the guess's Winner cell, and returns the guess with its place. */
function markWinner_(pool, place, guess) {
  pool.sheet.getRange(guess.row, pool.columns['Winner']).setValue('Winner ' + place);
  guess.place = place;
  return guess;
}

function noAnswer_() {
  notify_('No answer yet', 'Type the correct answer in the Settings tab, cell A2, then try again.');
}

/** note: recheckNote_'s paragraph, or '' */
function allMarked_(note) {
  notify_('All 12 winners are marked', 'To replace a winner who isn’t in store, type Not in store in their Winner cell, then run Next in line.' + (note || ''));
}

/**
 * No guess can take a free place. correct (winnerPool_'s count) tells the two cases apart: no
 * guess matches the answer at all (a typo in A2, say), or every correct guess is already marked.
 */
function noneLeft_(correct, note) {
  if (!correct) {
    return notify_('No correct guesses yet', 'No guess sent before the deadline matches the answer in Settings A2 or B2. Check the spelling there, then try again.' + (note || ''));
  }
  notify_('No correct guesses left', 'Every correct guess sent before the deadline is already marked.' + (note || ''));
}

/** Writes Yes or No in Correct for every guess. { answerSet, total, correct } */
function markAnswers_(ss) {
  var accepted = acceptedAnswers_(ss);
  var result = { answerSet: accepted.length > 0, total: 0, correct: 0 };
  var sheet = ss.getSheetByName(TABS.guess.name);
  var columns = headerColumns_(sheet);
  var lastRow = sheet.getLastRow();
  if (!result.answerSet || lastRow < 2) return result;
  var answers = sheet.getRange(2, columns['Answer'], lastRow - 1, 1).getValues();
  var marks = answers.map(function (cell) {
    if (!plain_(cell[0])) return [''];
    result.total++;
    var correct = accepted.indexOf(normalizeAnswer_(plain_(cell[0]))) >= 0;
    if (correct) result.correct++;
    return [correct ? 'Yes' : 'No'];
  });
  sheet.getRange(2, columns['Correct'], lastRow - 1, 1).setValues(marks);
  return result;
}

/** Settings A2 and the comma-separated B2, normalised. Empty when A2 is empty. */
function acceptedAnswers_(ss) {
  var sheet = ss.getSheetByName(SETTINGS.name);
  if (!sheet) return [];
  var cells = sheet.getRange(2, 1, 1, 2).getValues()[0];
  var main = normalizeAnswer_(plain_(cells[0]));
  if (!main) return [];
  var accepted = [main];
  String(cells[1] == null ? '' : cells[1])
    .split(',')
    .forEach(function (other) {
      var normalised = normalizeAnswer_(other);
      if (normalised && accepted.indexOf(normalised) < 0) accepted.push(normalised);
    });
  return accepted;
}

/** "Mr. Mime", "mr mime" and "MR-MIME" all read "mrmime"; "Flabébé" reads "flabebe". */
function normalizeAnswer_(value) {
  return String(value == null ? '' : value)
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '');
}

/* ------------------------------------------------------------------------------- helpers */

/** Text a spreadsheet could read as a formula gets a leading apostrophe (shown as typed, never run). */
function safe_(text) {
  return /^[=+\-@\t\r\n]/.test(text) ? "'" + text : text;
}

/** A cell as trimmed text, without a leading apostrophe */
function plain_(value) {
  return String(value == null ? '' : value).replace(/^'/, '').trim();
}

function digits_(value) {
  return String(value == null ? '' : value).replace(/[^0-9]/g, '');
}

/** True for a real date (a cell Sheets reads as a date and time), false for text or a number */
function isDate_(value) {
  return Object.prototype.toString.call(value) === '[object Date]' && !isNaN(value.getTime());
}

/** Trim, control characters and line breaks to spaces, spaces collapsed */
function clean_(value) {
  if (typeof value !== 'string') return '';
  return value
    .normalize('NFC')
    .replace(/[\p{Cc}\p{Zl}\p{Zp}]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Length in characters (an accented or CJK character counts once) */
function length_(text) {
  return Array.from(text).length;
}

/** Runs fn under the script lock; null if the lock is busy for 30s. */
function withLock_(fn) {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return null;
  try {
    return fn();
  } finally {
    lock.releaseLock();
  }
}

/** A dialog in the sheet, or the execution log when there is no sheet window (Run in the editor). */
function notify_(title, message) {
  try {
    var ui = SpreadsheetApp.getUi();
    ui.alert(title, message, ui.ButtonSet.OK);
  } catch (err) {
    console.log(title + ': ' + message);
  }
}
