"use client";

import React from "react";
import { Users } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: number | string;
  trendText: string;
  trendType?: "positive" | "warning" | "neutral";
}

export function MetricCard({
  title,
  value,
  trendText,
  trendType = "positive",
}: MetricCardProps) {
  const getTrendColor = () => {
    switch (trendType) {
      case "warning":
        return "text-[#FF8D28] bg-[#FF8D28]/10";
      case "neutral":
        return "text-[#000000]/60 bg-[#000000]/5";
      case "positive":
      default:
        return "text-[#34C759] bg-[#34C759]/10";
    }
  };

  return (
    <div className="bg-white rounded-[12px] p-6 border border-[#B3B3B3]/40 shadow-figma-subtle hover:shadow-figma-medium transition-all duration-200 flex items-center gap-5">
      {/* Icon Circle */}
      <div className="w-12 h-12 rounded-[12px] bg-[#EFF6FD] text-[#3B5BFE] flex items-center justify-center flex-shrink-0 border border-[#A5CBF0]/40 p-3">
        <Users className="w-6 h-6" />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p className="text-[12px] font-medium text-[#000000]/60 uppercase tracking-wider">
          {title}
        </p>
        <h3 className="text-[24px] font-bold text-[#000000] mt-0.5 tracking-tight">
          {value}
        </h3>
        <p className={`text-[12px] font-semibold mt-1 inline-block px-2 py-0.5 rounded-[999px] ${getTrendColor()}`}>
          {trendText}
        </p>
      </div>
    </div>
  );
}
