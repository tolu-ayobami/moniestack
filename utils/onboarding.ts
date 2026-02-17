export type OnboardingItem = {
    noiseImage: string;
    mainImage: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
};

export const onboardingItems: OnboardingItem[] = [
    {
        noiseImage: "/icons/noise1.png",
        mainImage: "/icons/onboarding1.png",
        titlePrefix: "Welcome to",
        titleHighlight: "Moniestack",
        description: "Get Started with your financial goals and pay bills",
    },
    {
        noiseImage: "/icons/noise2.png",
        mainImage: "/icons/onboarding2.png",
        titlePrefix: "Easy",
        titleHighlight: "Payments",
        description: "Send and receive money instantly with zero hassle",
    },
    {
        noiseImage: "/icons/noise2.png",
        mainImage: "/icons/onboarding3.png",
        titlePrefix: "Secure",
        titleHighlight: "Transactions",
        description: "Your money is protected with bank-level security",
    },
];
