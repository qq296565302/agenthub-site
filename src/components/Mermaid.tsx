"use client";

import { useEffect, useRef, useState } from "react";

interface MermaidProps {
  chart: string;
}

export default function Mermaid({ chart }: MermaidProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState(false);

  useEffect(() => {
    const renderChart = async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: "dark",
          themeVariables: {
            primaryColor: "#1c2024",
            primaryTextColor: "#e2e8f0",
            primaryBorderColor: "#60646c",
            lineColor: "#60646c",
            secondaryColor: "#1a1a1a",
            tertiaryColor: "#171717",
            background: "#1a1a1a",
            mainBkg: "#1a1a1a",
            nodeBorder: "#60646c",
            clusterBkg: "#171717",
            clusterBorder: "#363a3f",
            titleColor: "#e2e8f0",
            edgeLabelBackground: "#1a1a1a",
            nodeTextColor: "#e2e8f0",
          },
          flowchart: {
            htmlLabels: true,
            curve: "basis",
            padding: 15,
          },
          fontFamily: '"Inter", "Noto Sans SC", sans-serif',
          fontSize: 13,
        });

        const id = `mermaid-${Math.random().toString(36).slice(2, 11)}`;
        const { svg: renderedSvg } = await mermaid.render(id, chart);
        setSvg(renderedSvg);
        setError(false);
      } catch (err) {
        console.error("Mermaid render error:", err);
        setError(true);
      }
    };

    renderChart();
  }, [chart]);

  if (error) {
    return (
      <div className="bg-widget-dark rounded-lg p-6 text-silver text-sm">
        流程图渲染失败，请刷新页面重试
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="bg-widget-dark rounded-lg p-4 sm:p-6 overflow-x-auto [&_svg]:max-w-full [&_svg]:h-auto"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
