import React from "react";

const SkeletonCard = () => (
  <div
    className="flex flex-col gap-3 p-4 rounded-xl border"
    style={{ backgroundColor: "var(--color-card)", borderColor: "rgba(42,42,68,1)" }}
  >
    <div className="flex items-start justify-between gap-2">
      <div className="skeleton h-5 w-24 rounded" />
      <div className="skeleton h-8 w-8 rounded-lg" />
    </div>
    <div className="flex flex-col gap-2">
      <div className="skeleton h-4 w-full rounded" />
      <div className="skeleton h-4 w-3/4 rounded" />
      <div className="skeleton h-3 w-1/2 rounded mt-1" />
    </div>
    <div className="flex items-center gap-2">
      <div className="skeleton h-5 w-16 rounded" />
      <div className="skeleton h-5 w-12 rounded ml-auto" />
    </div>
    <div className="skeleton h-8 w-full rounded-lg" />
  </div>
);

const LoadingGrid = ({ count = 12 }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5 lg:gap-6">
    {Array.from({ length: count })?.map((_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

export default LoadingGrid;