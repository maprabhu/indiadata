"use client";

import { useEffect, useRef } from "react";
import * as echarts from "echarts/core";
import { LineChart } from "echarts/charts";
import {
  GridComponent,
  LegendComponent,
  TooltipComponent,
} from "echarts/components";
import { CanvasRenderer } from "echarts/renderers";
import type { EChartsCoreOption } from "echarts/core";
import type { DemoChart } from "@/data/demo/chart";

echarts.use([
  LineChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  CanvasRenderer,
]);

const COLORS = ["#1b5c9b", "#2c7a5b"];

/**
 * ECharts is loaded client-side only and tree-shaken through echarts/core.
 * The surrounding ChartFrame supplies the title, unit, demo label, and table fallback.
 */
export function DemoLineChart({ chart }: { chart: DemoChart }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const option: EChartsCoreOption = {
      animation: !reduceMotion,
      animationDuration: 500,
      color: COLORS,
      grid: { left: 8, right: 16, top: 16, bottom: 8, containLabel: true },
      tooltip: {
        trigger: "axis",
        valueFormatter: (value: unknown) => `${String(value)} ${chart.unit}`,
      },
      xAxis: {
        type: "category",
        data: [...chart.categories],
        boundaryGap: false,
        axisLine: { lineStyle: { color: "#dde5ed" } },
        axisTick: { show: false },
        axisLabel: { color: "#5a6b7c", fontSize: 12 },
      },
      yAxis: {
        type: "value",
        min: 0,
        axisLabel: { color: "#5a6b7c", fontSize: 12 },
        splitLine: { lineStyle: { color: "#eef2f6" } },
      },
      series: chart.series.map((series, index) => ({
        name: series.name,
        type: "line",
        data: [...series.values],
        symbol: "circle",
        symbolSize: 6,
        lineStyle: { width: 2 },
        itemStyle: { color: COLORS[index] ?? COLORS[0] },
        areaStyle:
          index === 0 ? { color: "rgba(27, 92, 155, 0.07)" } : undefined,
      })),
    };

    const instance = echarts.init(element, undefined, { renderer: "canvas" });
    instance.setOption(option);

    const observer = new ResizeObserver(() => {
      instance.resize();
    });
    observer.observe(element);

    return () => {
      observer.disconnect();
      instance.dispose();
    };
  }, [chart]);

  return (
    <div
      ref={containerRef}
      className="h-64 w-full sm:h-72"
      role="img"
      aria-label={`Illustrative line chart with ${chart.series.length} demonstration series across ${chart.categories.length} demo periods. The values are synthetic. Use the data table below for exact values.`}
    />
  );
}
