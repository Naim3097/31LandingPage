import { Tally } from "@/components/ui/Tally";
import { liveBidding } from "@/content/activities";

/**
 * The Live Bidding lot table, in the site's table language: 14px rows with #E5E7EB hairlines,
 * each a small static tick group (aria-hidden, one tick per lot), the name and the count
 * right-aligned; then the total row under a slightly stronger rule. The caption is visually
 * hidden.
 */
export function LotTable() {
  const { table } = liveBidding;
  return (
    <table className="act-table type-small">
      <caption className="sr-only">{table.caption}</caption>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row.name}>
            <td className="act-ticks">
              <Tally count={row.count} size="phone" />
            </td>
            <th scope="row">{row.name}</th>
            <td className="act-count">{row.count}</td>
          </tr>
        ))}
      </tbody>
      <tfoot>
        {/* The total's label sits under the tick column, its value right-aligned across the rest */}
        <tr>
          <th scope="row">{table.total.label}</th>
          <td colSpan={2} className="act-count">
            {table.total.value}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}
