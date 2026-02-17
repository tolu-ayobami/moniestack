"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, ShieldCheck } from "lucide-react";
import HeaderWithBack from "@/components/HeaderwithBack";
import { motion, AnimatePresence } from "framer-motion";

const banks = [
    "Access Bank",
    "First Bank",
    "GTBank",
    "UBA",
    "Zenith Bank",
    "Kuda Bank",
    "Opay",
    "Moniepoint",
    "Sterling Bank",
    "Fidelity Bank",
];

const schema = z.object({
    accountNumber: z
        .string()
        .length(10, "Account number must be 10 digits")
        .regex(/^\d+$/, "Must contain only numbers"),
    bank: z.string().min(1, "Please select a bank"),
    accountName: z.string().min(1, "Account name is required"),
});

type FormValues = z.infer<typeof schema>;

export default function LinkBankPage() {
    const [selectedBank, setSelectedBank] = useState("");
    const [bankDropdownOpen, setBankDropdownOpen] = useState(false);
    const [accountName] = useState("Ahmad Musa"); // would come from API lookup

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors, isValid },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        mode: "onChange",
        defaultValues: { accountName: "" },
    });

    const accountNumber = watch("accountNumber");
    const bank = watch("bank");

    // Sequential reveal logic
    const showBankSelect = accountNumber?.length === 10 && !errors.accountNumber;
    const showAccountName = showBankSelect && !!bank;
    const showContinue = showAccountName;

    const handleBankSelect = (bankName: string) => {
        setSelectedBank(bankName);
        setValue("bank", bankName, { shouldValidate: true });
        setBankDropdownOpen(false);

        // Simulate auto-fetching account name
        setValue("accountName", accountName, { shouldValidate: true });
    };

    const onSubmit = (data: FormValues) => {
        console.log("Link bank:", data);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <HeaderWithBack title="Link Your Bank" subtitle="Lorem ipsum dolor acrt" />

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col flex-1 px-5 mt-6"
            >
                <div className="flex flex-col gap-4 flex-1">

                    {/* Account Number */}
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <label className="text-sm text-foreground font-poppins mb-1 block">
                            Account number
                        </label>
                        <input
                            {...register("accountNumber")}
                            inputMode="numeric"
                            maxLength={10}
                            placeholder="1234567890"
                            className="w-full p-3 rounded-lg bg-card border border-border outline-none text-foreground placeholder:text-muted-foreground font-poppins text-sm focus:border-[#07187A] transition-colors"
                        />
                        {errors.accountNumber && (
                            <p className="text-xs text-red-500 mt-1 font-poppins">
                                {errors.accountNumber.message}
                            </p>
                        )}
                    </motion.div>

                    {/* Select Bank — reveals after valid account number */}
                    <AnimatePresence>
                        {showBankSelect && (
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 12 }}
                                transition={{ duration: 0.3 }}
                            >
                                <label className="text-sm text-foreground font-poppins mb-1 block">
                                    Select your bank
                                </label>
                                <div className="relative">
                                    <button
                                        type="button"
                                        onClick={() => setBankDropdownOpen(!bankDropdownOpen)}
                                        className="w-full p-3 rounded-lg bg-card border border-border text-left flex justify-between items-center font-poppins text-sm focus:border-[#07187A] transition-colors"
                                    >
                                        <span className={selectedBank ? "text-foreground" : "text-muted-foreground"}>
                                            {selectedBank || "Select Bank"}
                                        </span>
                                        <motion.span
                                            animate={{ rotate: bankDropdownOpen ? 180 : 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <ChevronDown size={18} className="text-muted-foreground" />
                                        </motion.span>
                                    </button>

                                    {/* Dropdown list */}
                                    <AnimatePresence>
                                        {bankDropdownOpen && (
                                            <motion.ul
                                                initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                                                exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
                                                transition={{ duration: 0.18 }}
                                                style={{ transformOrigin: "top" }}
                                                className="absolute top-full left-0 right-0 mt-1 bg-card border border-border rounded-lg shadow-lg z-20 overflow-hidden max-h-48 overflow-y-auto"
                                            >
                                                {banks.map((b) => (
                                                    <li key={b}>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleBankSelect(b)}
                                                            className={`w-full text-left px-4 py-3 text-sm font-poppins hover:bg-muted transition-colors ${selectedBank === b
                                                                ? "text-[#07187A] font-semibold bg-blue-50 dark:bg-blue-950/30"
                                                                : "text-foreground"
                                                                }`}
                                                        >
                                                            {b}
                                                        </button>
                                                    </li>
                                                ))}
                                            </motion.ul>
                                        )}
                                    </AnimatePresence>
                                </div>
                                {errors.bank && (
                                    <p className="text-xs text-red-500 mt-1 font-poppins">
                                        {errors.bank.message}
                                    </p>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Account Name — reveals after bank is selected */}
                    <AnimatePresence>
                        {showAccountName && (
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 12 }}
                                transition={{ duration: 0.3 }}
                            >
                                <label className="text-sm text-foreground font-poppins mb-1 block">
                                    Account Name
                                </label>
                                <input
                                    {...register("accountName")}
                                    readOnly
                                    placeholder="Ahmad Musa"
                                    className="w-full p-3 rounded-lg bg-muted border border-border outline-none text-foreground placeholder:text-muted-foreground font-poppins text-sm cursor-not-allowed"
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Info box — always visible, pushes down as fields appear */}
                    <motion.div
                        layout
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="mt-2 border border-border rounded-2xl p-4 bg-card"
                    >
                        <div className="flex items-center gap-2 mb-2">
                            <ShieldCheck size={16} className="text-foreground shrink-0" />
                            <h3 className="text-sm font-semibold text-foreground font-poppins">
                                How safe is my information?
                            </h3>
                        </div>
                        <p className="text-sm text-muted-foreground font-poppins leading-relaxed">
                            When you set up Direct Debit, your bank details are securely stored.
                        </p>
                    </motion.div>
                </div>

                {/* Button — disabled until all fields valid */}
                <div className="pb-10 pt-6">
                    <button
                        type="submit"
                        disabled={!isValid}
                        className="w-full bg-[#07187A] disabled:bg-muted disabled:text-muted-foreground text-white py-3 rounded-lg font-semibold font-poppins text-sm transition-all active:scale-[0.98]"
                    >
                        {showContinue ? "Continue" : "Verify"}
                    </button>
                </div>
            </form>
        </div>
    );
}