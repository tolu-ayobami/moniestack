"use client";
import { createContext, useContext } from "react";

interface FeatureFlags {
  loans: boolean;
  savings: boolean;
  investments: boolean;
}

const FeatureContext = createContext<FeatureFlags>({
  loans: true,
  savings: true,
  investments: false,
});

export const FeatureProvider = ({
  children,
  features,
}: {
  children: React.ReactNode;
  features: FeatureFlags;
}) => <FeatureContext.Provider value={features}>{children}</FeatureContext.Provider>;

export const useFeatures = () => useContext(FeatureContext);
