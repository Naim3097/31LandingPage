import { Fragment } from "react";
import type { Rich } from "@/content/types";

/**
 * Renders a content `Rich` run: plain text, inline links (.link-inline: navy 500, yellow on hover,
 * never underlined; external ones open in a new tab with rel="noopener") and the yellow tone
 * (content's tone "sun", rendered text-yellow). Place it inside the paragraph that sets the type
 * style.
 */
export function RichText({ value }: { value: Rich }) {
  return (
    <>
      {value.map((part, i) => {
        if (typeof part === "string") return <Fragment key={i}>{part}</Fragment>;
        if ("href" in part) {
          return (
            <a
              key={i}
              href={part.href}
              className="link-inline"
              {...(part.external ? { target: "_blank", rel: "noopener" } : {})}
            >
              {part.text}
            </a>
          );
        }
        return (
          <span key={i} className="text-yellow">
            {part.text}
          </span>
        );
      })}
    </>
  );
}
