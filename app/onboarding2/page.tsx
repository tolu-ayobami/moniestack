"use client"
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { fadeInLeft, fadeInRight, fadeIn, fadeOut } from "@/components/animations/variants";
import ProgressBar from "@/components/onboarding/progressbar";
import { PrimaryButton, SecondaryButton } from "@/components/onboarding/Primarybtn";
import OnboardingImage from "@/components/onboarding/Onboardingimg";
import TopNav from "@/components/onboarding/Topnav";

export default function Page() {

    return (
        <div className="min-h-screen md:mt-20  md:px-8 px-4 pb-6 pt-6">

            <div className="max-w-4xl mx-auto">

                <div className="flex justify-end ">
                    <TopNav skipTo="/onboarding3" />
                </div>


                <div className="mt-6 flex flex-col gap-20 md:flex-row md:items-center md:justify-center md:gap-12 lg:gap-20 ">

                    <motion.div
                        className="flex flex-col md:w-auto h-auto"
                        variants={fadeInRight}
                        initial="hidden"
                        animate="show"
                        data-testid="img-section"
                    >
                        <div>
                            <Image src="/icons/noise2.png" alt="noise" width={100} height={100} className="h-auto" />
                        </div>

                        <div className="mt-4 flex relative justify-center">
                            <Image
                                src="/icons/noise1.png"
                                alt="noise"
                                width={70}
                                height={70}
                                className="absolute right-[40px] top-[30px] z-40 h-auto"
                            />

                            <Image
                                src="/icons/onboarding2.png"
                                alt="noise"
                                width={200}
                                height={220}
                                className="z-50 "
                            />

                            <Image
                                src="/icons/noise1.png"
                                alt="noise"
                                width={70}
                                height={70}
                                className="absolute left-[45px] top-[140px] h-auto z-40"
                            />
                        </div>
                    </motion.div>


                    <div className=" flex flex-col gap-7 md:max-w-md">

                        <motion.div
                            className="flex flex-col md:flex-row md:gap-2"
                            variants={fadeInLeft}
                            initial="hidden"
                            animate="show"
                        >
                            <div className="flex flex-col md:flex-row md:gap-2">
                                <h1 className="text-[24px] font-semibold font-poppins">Lorem ipsum dolor </h1>
                            </div>
                        </motion.div>

                        <p className="font-poppins text-sm text-gray-600">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
                        </p>


                        <motion.div
                            className="flex w-full gap-4"
                            variants={fadeInLeft}
                            initial="hidden"
                            animate="show"
                            data-testid="progressbar"
                        >
                            <ProgressBar active={2} />
                        </motion.div>


                        <motion.div
                            className=" flex flex-col gap-4"
                            variants={fadeInLeft}
                            initial="hidden"
                            animate="show"
                        >
                            <Link href="/login">
                                <PrimaryButton>Get Started</PrimaryButton>
                            </Link>

                            <Link href="/login">
                                <SecondaryButton>Sign in</SecondaryButton>
                            </Link>

                        </motion.div>
                    </div>

                </div>
            </div>
        </div>
    );
}