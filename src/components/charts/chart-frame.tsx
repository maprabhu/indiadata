import type { ReactNode } from "react";
import { DemoDataLabel } from "@/components/ui/demo-data-label";
import { cn } from "@/lib/cn";

type LegendItem = {
  label: string;
  color: string;
};

type ChartFrameProps = {
  title: string;
  description?: string;
  unit: string;
  period: string;
  legend?: LegendItem[];
  note?: string;
  children: ReactNode;
  /** Accessible text alternative rendered beside the chart. */
  table: {
    caption: string;
    headers: string[];
    rows: Array<Array<string | number>>;
  };
  className?: string;
};

/**
 * Shared chart chrome: title, unit, period, demo label, legend, caveat, and a data
 * table fallback. No chart may render without these slots (docs/UI-DESIGN.md §7).
 */
export function ChartFrame({
  title,
  description,
  unit,
  period,
  legend,
  note,
  children,
  table,
  className,
}: ChartFrameProps) {
  return (
    <figure
      className={cn(
        "rounded-card border border-border bg-surface p-5 sm:p-6",
        className,
      )}
    >
      <figcaption>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-ink-900">{title}</h3>
            {description ? (
              <p className="mt-1 text-sm text-muted-600">{description}</p>
            ) : null}
          </div>
          <DemoDataLabel />
        </div>

        <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-muted-600">
          <div className="flex gap-1.5">
            <dt className="font-medium text-ink-700">Unit</dt>
            <dd>{unit}</dd>
          </div>
          <div className="flex gap-1.5">
            <dt className="font-medium text-ink-700">Period</dt>
            <dd>{period}</dd>
          </div>
        </dl>

        {legend && legend.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-4 text-xs text-muted-600">
            {legend.map((item) => (
              <li key={item.label} className="flex items-center gap-1.5">
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </li>
            ))}
          </ul>
        ) : null}
      </figcaption>

      <div className="mt-5">{children}</div>

      {note ? (
        <p className="mt-4 border-t border-border pt-3 text-xs leading-relaxed text-muted-600">
          {note}
        </p>
      ) : null}

      <details className="mt-3 text-sm">
        <summary className="inline-flex min-h-9 cursor-pointer items-center rounded text-xs font-medium text-blue-700 hover:text-blue-600">
          View data table
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <caption className="pb-2 text-left text-muted-600">
              {table.caption}
            </caption>
            <thead>
              <tr className="border-b border-border">
                {table.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="py-2 pr-4 font-semibold text-ink-700"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, rowIndex) => (
                <tr
                  key={rowIndex}
                  className="border-b border-border/70 last:border-0"
                >
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="py-2 pr-4 tabular-nums text-muted-600"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
