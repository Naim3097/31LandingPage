import { Render } from "@/components/ui/Render";
import type { ShelfItem } from "@/content/discover";
import { keepTogether } from "./keepTogether";

/**
 * The shelf as the site's product cards (home page, "New Arrivals"): a #F6F7FB tile with radius
 * 8px, the render contained and centred in it, then the name (16/24 500 navy) 16px under the
 * tile and 12px in from its edge. No prices, numerals or hover: these six are a sample of the
 * shelves, not links. Reading order 1 to 6.
 *
 * Two columns on phones and tablets, three from 1024px (two rows of three). Sizes are in
 * discover.css; the render shows at 218px from 640px (the site's 250px box with 16px inside it).
 * On phones it is half the row less the 20px gap, the tile's 10px and its own 4px each side.
 */
export function ProductGrid({ items }: { items: readonly ShelfItem[] }) {
  return (
    <ul role="list" className="discover-grid">
      {items.map((item) => (
        <li key={item.numeral}>
          <div className="tile discover-tile">
            {/* Named by the title right under it */}
            <Render
              asset={item.render}
              alt=""
              sizes="(min-width: 640px) 218px, calc(50vw - 58px)"
              className="discover-render"
            />
          </div>
          <h3 className="discover-name type-title">{keepTogether(item.name)}</h3>
        </li>
      ))}
    </ul>
  );
}
