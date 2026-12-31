"use client";

import dynamic from "next/dynamic";
import { EstimatorSkeleton, LibrarySkeleton } from "@/components/Skeletons";

export const LazyBeforeAfterLibrary = dynamic(
  () =>
    import("@/components/BeforeAfterLibrary").then(
      (mod) => mod.BeforeAfterLibrary
    ),
  {
    loading: () => <LibrarySkeleton />,
  }
);

export const LazyCostEstimator = dynamic(
  () => import("@/components/CostEstimator").then((mod) => mod.CostEstimator),
  {
    loading: () => <EstimatorSkeleton />,
  }
);
