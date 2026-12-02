/**
 * DEMONSTRATION CHART DATA — NOT A REAL STATISTIC.
 *
 * Synthetic values exist only to preview the chart component. The labels deliberately
 * avoid naming a real indicator, geography, unit, or period so the chart cannot be
 * mistaken for an actual time series. The UI renders a visible demo label and a data
 * table fallback beside it.
 */
export const demoChart = {
  title: "Illustrative index",
  subtitle: "Chart component preview",
  unit: "Illustrative index (demo)",
  period: "Demo periods 1–8",
  categories: ["P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8"],
  series: [
    {
      name: "Series A (demo)",
      values: [42, 45, 44, 51, 55, 53, 60, 64],
    },
    {
      name: "Series B (demo)",
      values: [30, 33, 38, 36, 41, 45, 47, 52],
    },
  ],
  note: "Demonstration data — not a real statistic. The values are synthetic and exist only to preview the chart component.",
} as const;

export type DemoChart = typeof demoChart;
