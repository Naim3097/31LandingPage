/** @OnlyCurrentDoc */

/*
 * 31 Collectibles Official Launch: RSVPs and Guess the Pokémon entries
 * ====================================================================
 *
 * The launch page sends every RSVP and every guess here, and this script writes each one as a
 * row in this Google Sheet. It also adds a "31 Launch" menu to the sheet: Set up sheet, Check
 * answers and Draw a winner. Only people you share the sheet with can see the entries.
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
 *  - 31 Launch > Draw a winner picks a random correct guess that has not won yet, writes
 *    "Draw 1, <time>" in its Winner cell and shows the name. Run it once per winner.
 *  - To accept another spelling later, add it to B2 and run Check answers again. Check answers
 *    rewrites the whole Correct column, so change B2 rather than a Correct cell.
 *  - Sorting or filtering the tabs is fine. Keep the header row (row 1) as it is; extra columns
 *    of your own to the right are fine too.
 *
 * CHANGING THIS SCRIPT LATER
 *   Paste the new version and Save, then Deploy > Manage deployments > the pencil (Edit) >
 *   Version: New version > Deploy. The URL stays the same. (Deploy > New deployment would make
 *   a new URL, and Vercel would need it.)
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
 */

var VERSION = 1;
var TIME_ZONE = 'Asia/Kuala_Lumpur';
/** How "Submitted at" shows in the sheet (spreadsheet number format) */
var STAMP_FORMAT = 'yyyy-mm-dd hh:mm:ss';
/** The time written in a Winner cell (Utilities.formatDate pattern) */
var DRAW_FORMAT = 'yyyy-MM-dd HH:mm';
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
    '31 Launch > Draw a winner picks a random correct guess that has not won yet. Run it once per winner.',
    'Keep this spreadsheet private: it holds people’s contact details.',
  ],
};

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
  var message = secretSet
    ? 'The RSVPs, Guesses and Settings tabs are ready. Next: Deploy > New deployment (see the top of Code.gs).'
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

function ensureSettings_(ss) {
  var sheet = ss.getSheetByName(SETTINGS.name);
  if (sheet) return sheet; // never overwrite what the team typed
  sheet = ss.insertSheet(SETTINGS.name);
  sheet.getRange(1, 1, 1, SETTINGS.headers.length).setValues([SETTINGS.headers]).setFontWeight('bold');
  sheet.setFrozenRows(1);
  sheet.getRange(2, 1, 1, SETTINGS.headers.length).setNumberFormat('@');
  var lines = SETTINGS.howTo.map(function (line) {
    return [line];
  });
  sheet.getRange(4, 1, lines.length, 1).setValues(lines);
  sheet.getRange(4, 1).setFontWeight('bold');
  sheet.setColumnWidth(1, 260);
  sheet.setColumnWidth(2, 320);
  return sheet;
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

/* ------------------------------------------------------------------------- menu: answers */

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('31 Launch')
    .addItem('Set up sheet', 'setup')
    .addSeparator()
    .addItem('Check answers', 'checkAnswers')
    .addItem('Draw a winner', 'drawWinner')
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

/** Menu "Draw a winner": one random correct guess that has not won yet. */
function drawWinner() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var ui = SpreadsheetApp.getUi();

  var before = withLock_(function () {
    ensureSetup_(ss);
    var marked = markAnswers_(ss);
    return { answerSet: marked.answerSet, pool: drawPool_(ss) };
  });
  if (!before) return notify_('Busy', 'Entries are being saved right now. Try again in a moment.');
  if (!before.answerSet) {
    return notify_('No answer yet', 'Type the correct answer in the Settings tab, cell A2, then draw again.');
  }
  if (!before.pool.candidates.length) {
    return notify_('No one left to draw', 'Every correct guess has already won, or there are no correct guesses yet.');
  }

  // Ask before taking the lock, so an open dialog never holds up entries
  var count = before.pool.candidates.length;
  var question = count === 1 ? '1 correct guess has not won yet. Draw it now?' : count + ' correct guesses have not won yet. Draw one now?';
  if (ui.alert('Draw a winner?', question, ui.ButtonSet.OK_CANCEL) !== ui.Button.OK) return;

  var won = withLock_(function () {
    var pool = drawPool_(ss); // again: the sheet may have changed while the dialog was open
    if (!pool.candidates.length) return null;
    var pick = pool.candidates[Math.floor(Math.random() * pool.candidates.length)];
    var number = pool.drawn + 1;
    var stamp = Utilities.formatDate(new Date(), TIME_ZONE, DRAW_FORMAT);
    pool.sheet.getRange(pick.row, pool.columns['Winner']).setValue('Draw ' + number + ', ' + stamp);
    SpreadsheetApp.flush();
    return { number: number, pick: pick };
  });
  if (!won) return notify_('No one left to draw', 'Every correct guess has already won.');
  notify_('Winner ' + won.number, won.pick.name + '\n' + won.pick.phone + '\nRow ' + won.pick.row + ' in Guesses.');
}

/** Correct guesses without a Winner value, and how many draws there have been. */
function drawPool_(ss) {
  var sheet = ss.getSheetByName(TABS.guess.name);
  var columns = headerColumns_(sheet);
  var lastRow = sheet.getLastRow();
  var pool = { sheet: sheet, columns: columns, candidates: [], drawn: 0 };
  if (lastRow < 2) return pool;
  var rows = sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getValues();
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    var winner = plain_(row[columns['Winner'] - 1]);
    if (winner) {
      pool.drawn++;
    } else if (plain_(row[columns['Correct'] - 1]) === 'Yes') {
      pool.candidates.push({
        row: i + 2,
        name: plain_(row[columns['Name'] - 1]),
        phone: plain_(row[columns['Mobile'] - 1]),
      });
    }
  }
  return pool;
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
