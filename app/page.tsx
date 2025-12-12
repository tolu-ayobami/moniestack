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
          <TopNav skipTo="/onboarding2" hideBack/>
        </div>


        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-center md:gap-12 lg:gap-20 ">

          <motion.div
            className="flex flex-col md:w-auto"
            variants={fadeInLeft}
            initial="hidden"
            animate="show"
            data-testid="img-section"
          >
            <div>
              <Image src="/icons/noise2.png" alt="noise" width={100} height={100} className="h-auto"/>
            </div>

            <OnboardingImage src="/icons/onboarding1.png" />

          </motion.div>


          <div className="flex flex-col gap-6 md:max-w-md">

            <motion.div
              className="flex flex-col md:flex-row md:gap-2"
              variants={fadeInRight}
              initial="hidden"
              animate="show"
            >
              <h1 className="text-[24px] font-semibold font-poppins">Welcome to</h1>
              <h1 className="text-[24px] font-semibold font-poppins">Moniestack</h1>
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
              <ProgressBar active={1} />
            </motion.div>


            <motion.div
              className=" flex flex-col gap-4"
              variants={fadeInRight}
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