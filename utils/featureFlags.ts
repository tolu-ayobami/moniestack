export const FeatureFlags = {
  loans: process.env.NEXT_PUBLIC_ENABLE_LOANS === "true",
  savings: process.env.NEXT_PUBLIC_ENABLE_SAVINGS === "true",
  investments: process.env.NEXT_PUBLIC_ENABLE_INVESTMENTS === "false",
};
