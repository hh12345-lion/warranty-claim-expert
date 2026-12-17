import Link from "next/link";
import type { GuideBlock } from "@/data/guides";

/** Text with [label](/path) internal links and **bold** runs. */
export function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*)/g).map((part, i) => {
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <Link key={i} href={link[2]} className="font-medium text-accent underline underline-offset-2 hover:text-heading">
              {link[1]}
            </Link>
          );
        }
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        return bold ? (
          <strong key={i} className="font-semibold text-heading">
            {bold[1]}
          </strong>
        ) : (
          part
        );
      })}
    </>
  );
}

/** One block of a guide section: a paragraph, sub-heading, list or table. */
export function GuideBlockView({ block }: { block: GuideBlock }) {
  if (typeof block === "string") {
    return (
      <p className="mt-4">
        <Inline text={block} />
      </p>
    );
  }
  if ("h3" in block) return <h3>{block.h3}</h3>;
  if ("ul" in block) {
    return (
      <ul className="mt-4">
        {block.ul.map((x) => (
          <li key={x}>
            <Inline text={x} />
          </li>
        ))}
      </ul>
    );
  }
  if ("ol" in block) {
    return (
      <ol className="mt-4 space-y-2">
        {block.ol.map((x) => (
          <li key={x} className="ml-5">
            <Inline text={x} />
          </li>
        ))}
      </ol>
    );
  }
  return (
    <div className="mt-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
        <thead className="bg-section-alt">
          <tr>
            {block.table.head.map((h, i) => (
              <th key={i} scope="col" className="px-4 py-3 font-semibold text-heading">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.table.rows.map((row) => (
            <tr key={row[0]} className="border-t border-border align-top">
              {row.map((cell, j) =>
                j === 0 ? (
                  <th key={j} scope="row" className="px-4 py-3 font-medium text-heading">
                    {cell}
                  </th>
                ) : (
                  <td key={j} className="px-4 py-3">
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
