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
import Loancard from '@/components/loans/cards/Loancard';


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
    { label: 'Investment', icon: "/icons/quick-save.svg", link: "/dashboard/savings" },
]


const bills = [
    { label: 'Airtime', icon: <Smartphone className="text-orange-500" />, link: "/dashboard/bills" },
    { label: 'Data', icon: <Globe className="text-rose-500" />, link: "/dashboard/bills" },
    { label: 'Electricity', icon: <Lightbulb className="text-indigo-600" />, link: "/dashboard/bills" },
    { label: 'Cable', icon: <Tv className="text-purple-500" />, link: "/dashboard/bills" },
]


const kycSteps = [
    { id: 'nin', label: 'Verify your Nin', icon: "/icons/nin.svg", link: "/dashboard/more/kyc/nin" },
    { id: 'bvn', label: 'Verify your BVN', icon: "/icons/bvn.svg", link: "/dashboard/more/kyc/bvn" },
    { id: 'face', label: 'Face verification', icon: "/icons/face-verification.svg", link: "/dashboard/more/kyc/verification" },
    { id: 'address', label: 'Verify your address', icon: "/icons/address.svg", link: "/dashboard/more/kyc/address" },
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
                        <Loancard />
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
                <h3 className="text-xs font-bold mb-3 tracking-wider text-foreground uppercase">Loans</h3>
                <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                    {loans.map((item, i) => (
                        <div
                            key={i}
                            onClick={() => router.push(item.link)}
                            className="w-[100px] bg-card text-foreground p-2 rounded-xl flex flex-col items-center shadow-sm border border-border flex-shrink-0"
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

            <section className="px-4 mt-6">
                <h3 className="text-xs font-bold mb-3 tracking-wider text-foreground uppercase">Savings</h3>
                <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                    {savings.map((item, i) => (
                        <div key={i} onClick={() => router.push(item.link)} className="w-[90px] bg-card text-foreground p-2 rounded-xl flex flex-col items-center border border-border flex-shrink-0">
                            <Image src={item.icon} alt={item.label} width={50} height={50} className="p-1 rounded-lg mb-2" />
                            <span className="text-[10px] font-medium">{item.label}</span>
                        </div>
                    ))}
                </div>
            </section>


            <section className="px-4 mt-6">
                <div onClick={() => router.push(animate[index].link)} className="bg-card text-foreground p-1 rounded-2xl shadow-sm border border-border overflow-hidden relative">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.97 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.97 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                            className="flex items-center gap-4"
                        >
                            <div className="p-3 rounded-xl text-foreground flex-shrink-0">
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

            <section className="px-4 mt-6">
                <h3 className="text-xs font-bold mb-3 tracking-wider text-foreground uppercase">Bills</h3>
                <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                    {bills.map((item, i) => (
                        <div onClick={() => router.push(item.link)} key={i} className="w-[90px] bg-card p-2 text-foreground rounded-xl flex flex-col items-center border border-border flex-shrink-0">
                            <p className="mb-1 p-1 flex-shrink-0">{item.icon}</p>
                            <span className="text-[10px] font-medium">{item.label}</span>
                        </div>
                    ))}
                </div>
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
                                        className={`min-w-[140px] py-3 px-2 rounded-2xl shadow-sm border transition-all duration-300 flex flex-col items-center text-center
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
                                        <p className={`text-xs font-medium  ${isActive ? 'text-card-foreground' : 'text-card-foreground/60'}`}>
                                            {todo.label}
                                        </p>
                                        {/* {!isActive && (
                                            <span className="text-[8px]  text-card-foreground  font-bold uppercase">Locked</span>
                                        )}*/}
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