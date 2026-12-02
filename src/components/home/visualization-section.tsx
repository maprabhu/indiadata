import { ChartFrame } from "@/components/charts/chart-frame";
import { DemoLineChart } from "@/components/charts/demo-line-chart";
import { Icon } from "@/components/ui/icon";
import { PageContainer, SectionHeading } from "@/components/ui/section";
import { demoChart } from "@/data/demo/chart";

export function VisualizationSection() {
  const tableRows = demoChart.categories.map((category, index) => [
    category,
    ...demoChart.series.map((series) => series.values[index] ?? "—"),
  ]);

  return (
    <section aria-labelledby="visualization-heading">
      <PageContainer className="py-14 sm:py-16">
        <SectionHeading
          title="See how a chart will look"
          description="A reusable chart container with a title, unit, period, legend, caveat, and a data-table alternative. The values below are synthetic."
          action={{ href: "/insights", label: "Insights preview" }}
        />

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
          <div className="rounded-card border border-border bg-white p-5 sm:p-6">
            <h3 className="text-base font-semibold text-ink-900">
              Built for reading, not decoration
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-600">
              <li className="flex gap-2.5">
                <Icon name="check" className="mt-0.5 h-4 w-4 text-green-600" />
                Every chart states its unit and period.
              </li>
              <li className="flex gap-2.5">
                <Icon name="check" className="mt-0.5 h-4 w-4 text-green-600" />
                Missing values become gaps, never zero.
              </li>
              <li className="flex gap-2.5">
                <Icon name="check" className="mt-0.5 h-4 w-4 text-green-600" />
                A data table provides a text alternative.
              </li>
              <li className="flex gap-2.5">
                <Icon name="check" className="mt-0.5 h-4 w-4 text-green-600" />
                The y-axis starts at zero, with no truncation.
              </li>
            </ul>
            <p className="mt-5 border-t border-border pt-4 text-xs leading-relaxed text-muted-500">
              Apache ECharts is loaded on the client only and tree-shaken through
              its core build.
            </p>
          </div>

          <ChartFrame
            title={demoChart.title}
            description={demoChart.subtitle}
            unit={demoChart.unit}
            period={demoChart.period}
            legend={demoChart.series.map((series, index) => ({
              label: series.name,
              color: index === 0 ? "#1b5c9b" : "#2c7a5b",
            }))}
            note={demoChart.note}
            table={{
              caption:
                "Demonstration values shown in the chart. Synthetic, not a real statistic.",
              headers: ["Demo period", ...demoChart.series.map((s) => s.name)],
              rows: tableRows,
            }}
          >
            <DemoLineChart chart={demoChart} />
          </ChartFrame>
        </div>
      </PageContainer>
    </section>
  );
}
