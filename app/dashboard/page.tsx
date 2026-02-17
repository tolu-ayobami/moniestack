"use client"
import React, { useEffect, useState } from 'react';
import {
    Smartphone, Globe, Lightbulb, Tv,
} from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import RecentTransactionsTable from '@/components/tables/table';
import { transactions } from '@/utils/transaction';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import BalanceCard from '@/components/savings/cards/SavingsBalancecard';
import { FaEye, FaEyeSlash } from 'react-icons/fa';


const loans = [
    { label: 'Federal Govt Workers Loan', icon: "/icons/fg-loan.svg", link: "/dashboard/loans/personal-info" },
    { label: 'State Govt Workers Loan', icon: "/icons/state-loan.svg", link: "/dashboard/loans/personal-info" },
    { label: 'NYSC Members Loan', icon: "/icons/nysc-loan.svg", link: "/dashboard/loans/personal-info" },
    { label: 'Self Employed (Fast Cash)', icon: "/icons/fast-cash.svg", link: "/dashboard/loans/personal-info" },
]

const savings = [
    { label: 'Quick Save', icon: "/icons/quick-save.svg", link: "/dashboard/savings/quick-save" },
    { label: 'Monielock', icon: "/icons/monie-lock.svg", link: "/dashboard/savings/monie-lock" },
    { label: 'Monie Target', icon: "/icons/monie-target.svg", link: "/dashboard/savings/monie-target" },
]


const bills = [
    { label: 'Airtime', icon: <Smartphone className="text-orange-500" />, link: "/dashboard/bills" },
    { label: 'Data', icon: <Globe className="text-rose-500" />, link: "/dashboard/bills" },
    { label: 'Electricity', icon: <Lightbulb className="text-indigo-600" />, link: "/dashboard/bills" },
    { label: 'Cable', icon: <Tv className="text-purple-500" />, link: "/dashboard/bills" },
]


const kycSteps = [
    { id: 'nin', label: 'Verify your Nin', icon: "/icons/nin.svg", link: "/dashboard/kyc/nin" },
    { id: 'bvn', label: 'Verify your BVN', icon: "/icons/bvn.svg", link: "/dashboard/kyc/bvn" },
    { id: 'face', label: 'Enable face verification', icon: "/icons/face-verification.svg", link: "/dashboard/kyc/verification" },
    { id: 'address', label: 'Verify your address', icon: "/icons/address.svg", link: "/dashboard/kyc/address" },
];


const animate = [
    { icon: "/icons/target-animate.svg", title: "Start a Target Savings", description: "Set goals. Track progress. Achieve more", link: "/dashboard/savings/monie-target" },
    { icon: "/icons/lock-animate.svg", title: "Lock your funds for future purpose", description: "Set goals. Track progress. Achieve more.", link: "/dashboard/savings/monie-lock" },
]


const transfer = [
    { icon: "/icons/bluup.svg", label: "Transfer Funds", link: "/dashboard/wallet/transfertobank" },
    { icon: "/icons/bludown.svg", label: "Fund Wallet", link: "/dashboard/wallet/fund-wallet" },
]


const Dashboard = () => {

    const [copied, setCopied] = useState(false);

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };


    const [completedSteps, setCompletedSteps] = useState<string[]>([]);

    const [showLoanBalance, setShowLoanBalance] = useState(false);

    const remainingSteps = kycSteps.filter(step => !completedSteps.includes(step.id));

    const router = useRouter();

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setIndex((prev) => (prev + 1) % animate.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);


    return (
        <div className=" text-foreground max-w-md mx-auto  min-h-screen pb-24 font-sans text-slate-800">
            <section className="px-4 py-1">
                <Swiper
                    modules={[Pagination, Autoplay]}
                    pagination={{ clickable: true }}
                    spaceBetween={20}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    className="rounded-2xl pb-8"
                >

                    <SwiperSlide>
                        <div className=" relative bg-card-gradient mt-6 py-3 px-4 rounded-lg text-white shadow-lg overflow-hidden">
                            <Image
                                src="/images/wave.png"
                                alt="wave overlay"
                                fill
                                className="absolute bottom-0 left-0 w-full h-auto object-contain opacity-30 pointer-events-none"
                            />

                            <div className="relative z-10 h-full flex flex-col">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <p className="text-[10px] text-[#D1D1D6] font-poppins">Loan Balance</p>

                                            <button onClick={() => setShowLoanBalance(!showLoanBalance)}>
                                                {showLoanBalance ? <FaEye size={12} /> : <FaEyeSlash size={12} />}
                                            </button>
                                        </div>
                                        <h2 className="text-2xl font-bold ">
                                            {showLoanBalance ? "₦ 0.00" :
                                                <div className="flex gap-1 mt-3">
                                                    <div className="w-4 h-1 bg-white rounded-sm"></div>
                                                    <div className="w-4 h-1 bg-white rounded-sm"></div>
                                                    <div className="w-1 h-1 bg-white mb-2"></div>
                                                    <div className="w-4 h-1 bg-white rounded-sm"></div>
                                                </div>
                                            }
                                        </h2>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] text-[#D1D1D6] uppercase font-poppins">Next Repayment</p>
                                        <h2 className="text-lg font-bold">₦0.00</h2>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center mt-4">
                                    <button onClick={() => router.push("/dashboard/loans/loan-types")} className="bg-white text-blue-900 px-6 py-2 rounded-md font-bold text-xs shadow-md">
                                        Apply for loan
                                    </button>


                                    <div className="flex items-center gap-2 text-sm font-poppins text-[#D1D1D6] relative">
                                        <span>0090123499</span>
                                        <button onClick={() => handleCopy("0090123499")}>
                                            <Image src="/icons/copy.svg" alt="copy" width={20} height={20} />
                                        </button>


                                        <AnimatePresence>
                                            {copied && (
                                                <motion.span
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: -20 }}
                                                    exit={{ opacity: 0 }}
                                                    className="absolute -top-4 right-0 text-[10px] bg-white text-blue-900 px-2 py-0.5 rounded-full font-bold shadow-sm"
                                                >
                                                    Copied!
                                                </motion.span>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>

                    <SwiperSlide>
                        <BalanceCard
                            title="Savings Balance"
                            amount={100000}
                            backgroundImage="/images/wave.png"
                        />
                    </SwiperSlide>

                    <div className="custom-pagination mt-8 flex justify-center gap-1"></div>
                </Swiper>
            </section>

            <section className="px-4 ">
                <div className="flex gap-3 overflow-x-auto  scrollbar-hide">
                    {loans.map((item, i) => (
                        <div
                            key={i}
                            onClick={() => router.push(item.link)}
                            className="w-[100px] bg-card text-foreground p-3 rounded-xl flex flex-col items-center shadow-sm border border-border flex-shrink-0"
                        >
                            <Image
                                src={item.icon}
                                alt={item.label}
                                width={45}
                                height={45}
                                className="p-1 rounded-lg mb-2"
                            />
                            <span className="text-[10px] flex flex-wrap font-medium text-center">
                                {item.label}
                            </span>
                        </div>
                    ))}
                </div>
            </section>


            <section className="grid grid-cols-3 gap-3 px-4 mt-8">
                {savings.map((item, i) => (
                    <div key={i} onClick={() => router.push(item.link)} className="min-w-[90px] bg-card text-foreground p-2 rounded-xl flex flex-col items-center border border-border flex-shrink-0">

                        <Image src={item.icon} alt={item.label} width={50} height={50} className="p-1 rounded-lg mb-2" />

                        <span className="text-[10px] font-medium">{item.label}</span>
                    </div>
                ))}
            </section>


            <section className="px-4 mt-8">
                <div onClick={() => router.push(animate[index].link)} className="bg-card text-foreground p-4 rounded-2xl shadow-sm border border-border overflow-hidden  relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            className="flex items-center gap-4"
                        >
                            <div className="p-3rounded-xl  text-foreground flex-shrink-0">
                                <Image
                                    src={animate[index].icon}
                                    alt={animate[index].title}
                                    width={50}
                                    height={50}
                                />
                            </div>
                            <div>
                                <h3 className="font-bold text-xs leading-tight">
                                    {animate[index].title}
                                </h3>
                                <p className="text-xs text-gray-500 mt-0.5">
                                    {animate[index].description}
                                </p>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>

            <section className="px-4 mt-6">
                <div className="grid grid-cols-2 gap-3 mt-4">
                    {transfer.map((item, i) => (
                        <div onClick={() => router.push(item.link)} key={i} className="bg-card text-foreground p-2 rounded-xl flex flex-col items-center border border-border">
                            <Image src={item.icon} alt={item.label} width={25} height={25} />
                            <span className="text-[10px] mt-2 font-medium">{item.label}</span>
                        </div>
                    ))}
                </div>
            </section>


            <section className="grid grid-cols-4 gap-3 px-4 mt-6">
                {bills.map((item, i) => (
                    <div onClick={() => router.push(item.link)} key={i} className="bg-card text-foreground p-4 rounded-xl flex flex-col items-center border border-border">
                        {item.icon}
                        <span className="text-[10px] mt-2 font-medium">{item.label}</span>
                    </div>
                ))}
            </section>

            <section className="px-4 mt-6">
                {remainingSteps.length > 0 && (
                    <>
                        <h3 className="text-xs font-bold mb-3 tracking-wider text-foreground uppercase">To-do</h3>
                        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                            {remainingSteps.map((todo, i) => {
                                const isActive = i === 0
                                return (
                                    <div
                                        key={todo.id}
                                        onClick={() => isActive && router.push(todo.link)}
                                        className={`min-w-[140px] py-1 px-2 rounded-2xl shadow-sm border transition-all duration-300 flex flex-col items-center text-center
                                ${isActive
                                                ? 'bg-card text-card-foreground border border-border opacity-100 cursor-pointer scale-100'
                                                : 'bg-card text-card-foreground  border border-border opacity-60 cursor-not-allowed scale-95'
                                            }`}
                                    >
                                        <div className={`${isActive ? 'grayscale-0' : 'grayscale'}`}>
                                            <Image
                                                src={todo.icon}
                                                alt={todo.label}
                                                width={30}
                                                height={30}
                                                className="p-1 rounded-lg mb-2"
                                            />
                                        </div>
                                        <p className={`text-xs font-medium leading-tight ${isActive ? 'text-card-foreground' : 'text-card-foreground/60'}`}>
                                            {todo.label}
                                        </p>
                                        {!isActive && (
                                            <span className="text-[8px] mt-2 text-card-foreground  font-bold uppercase">Locked</span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </>
                )}
            </section>

            <section className="px-4 mt-4">
                <div data-testid="recent-transactions" className=''>
                    <RecentTransactionsTable transactions={transactions} />
                </div>
            </section>
        </div>
    );
};

export default Dashboard;