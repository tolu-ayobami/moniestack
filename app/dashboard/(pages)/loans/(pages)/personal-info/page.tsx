"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-toastify";
import Image from "next/image";
import ClipLoader from "react-spinners/ClipLoader";
import { useMutation } from "@tanstack/react-query";
import HeaderWithBack from "@/components/HeaderwithBack";
import TextInput from "@/features/(auth)/components/TextInput";
import PrimaryButton from "@/features/(auth)/components/PrimaryButtons";
import PhoneInputField from "@/features/(auth)/components/PhoneInput";
import DateInput from "@/components/Datepicker";
import SelectInput from "@/components/selectinput";

// ─── Types ────────────────────────────────────────────────────────────────────

interface FieldOption {
    value: string;
    label: string;
}

interface FormField {
    name: string;
    label: string;
    type: "text" | "number" | "textarea" | "select" | "date" | "phone";
    required: boolean;
    placeholder?: string;
    helper?: string;
    disabled?: boolean;
    defaultValue?: string | number;
    min?: number;
    dependsOn?: string;
    options?: FieldOption[];
    validation?: {
        pattern: string;
        message: string;
    };
}

interface FormSection {
    sectionId: string;
    title: string;
    description: string;
    fields: FormField[];
}

interface FormConfig {
    loanTypeId: string;
    loanTypeName: string;
    sections: FormSection[];
}

// ─── Mock Service (swap with real API later) ─────────────────────────────────

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function fetchFormConfig(loanTypeId: string): Promise<FormConfig> {
    await delay(600);
    return {
        loanTypeId,
        loanTypeName: "NYSC Loan",
        sections: [
            {
                sectionId: "personal_details",
                title: "Personal Details",
                description: "We need these details to verify your identity",
                fields: [
                    {
                        name: "ageConfirmation",
                        label: "Are you older than 18 years?",
                        type: "select",
                        required: true,
                        options: [
                            { value: "yes", label: "Yes" },
                            { value: "no", label: "No" },
                        ],
                    },
                    {
                        name: "email",
                        label: "Email",
                        type: "text",
                        required: true,
                        placeholder: "you@example.com",
                    },
                    {
                        name: "firstName",
                        label: "First Name",
                        type: "text",
                        required: true,
                        placeholder: "First name",
                    },
                    {
                        name: "lastName",
                        label: "Last Name",
                        type: "text",
                        required: true,
                        placeholder: "Last name",
                    },
                    {
                        name: "phone",
                        label: "Phone Number",
                        type: "phone",
                        required: true,
                        placeholder: "08012345678",
                    },
                    {
                        name: "bvn",
                        label: "BVN (Bank Verification Number)",
                        type: "text",
                        required: true,
                        placeholder: "Enter your 11-digit BVN",
                        validation: {
                            pattern: "^[0-9]{11}$",
                            message: "BVN must be exactly 11 digits",
                        },
                    },
                    {
                        name: "gender",
                        label: "Gender",
                        type: "select",
                        required: true,
                        options: [
                            { value: "male", label: "Male" },
                            { value: "female", label: "Female" },
                        ],
                    },
                    {
                        name: "dob",
                        label: "Date of Birth",
                        type: "date",
                        required: true,
                    },
                    {
                        name: "address",
                        label: "Home Address",
                        type: "textarea",
                        required: true,
                        placeholder: "Enter your full residential address",
                    },
                    {
                        name: "stateOfOrigin",
                        label: "State of Origin",
                        type: "select",
                        required: true,
                        options: [
                            { value: "lagos", "label": "Lagos" },
                            { value: "oyo", label: "Oyo" },
                            { value: "kano", label: "Kano" },
                            { value: "abuja", label: "FCT Abuja" },
                            { value: "rivers", label: "Rivers" },
                        ],
                    },
                    {
                        name: "lga",
                        label: "Local Government Area",
                        type: "select",
                        required: true,
                        dependsOn: "stateOfOrigin",
                        options: [],
                    },
                ],
            },
            {
                sectionId: "employment_details",
                title: "Employment Details",
                description: "Tell us about your NYSC posting and income",
                fields: [
                    {
                        name: "ppaBranch",
                        label: "PPA Branch / Organization",
                        type: "text",
                        required: true,
                        placeholder: "e.g., Ministry of Education, Ikeja",
                    },
                    {
                        name: "ppaAddress",
                        label: "PPA Address",
                        type: "textarea",
                        required: true,
                        placeholder: "Enter full address of your PPA",
                    },
                    {
                        name: "stateOfService",
                        label: "State of Service",
                        type: "select",
                        required: true,
                        options: [
                            { value: "lagos", label: "Lagos" },
                            { value: "oyo", label: "Oyo" },
                            { value: "kano", label: "Kano" },
                            { value: "abuja", label: "FCT Abuja" },
                        ],
                    },
                    {
                        name: "startDate",
                        label: "NYSC Start Date",
                        type: "date",
                        required: true,
                    },
                    {
                        name: "endDate",
                        label: "NYSC End Date",
                        type: "date",
                        required: true,
                    },
                    {
                        name: "monthlySalary",
                        label: "Total Monthly Income (₦)",
                        type: "number",
                        required: true,
                        placeholder: "e.g., 83000",
                        helper: "Include NYSC allowance (₦33,000) + any side income",
                        min: 33000,
                    },
                    {
                        name: "additionalIncome",
                        label: "Additional Monthly Income (Optional)",
                        type: "number",
                        required: false,
                        placeholder: "0",
                        helper: "Any freelance work, business, or family support",
                    },
                ],
            },
        ],
    };
}

async function submitApplication(data: Record<string, any>) {
    await delay(1500);
    return {
        success: true,
        message: "Application submitted successfully. You are eligible!",
        data: {
            applicationId: "app_temp_12345",
            eligible: true,
            eligibleAmount: Math.round(Number(data.monthlySalary || 83000) * 3),
            minAmount: 50000,
            maxAmount: 500000,
            recommendedAmount: 150000,
            calculationBasis: "3x monthly salary",
            nextStep: "LOAN_AMOUNT",
        },
    };
}

async function validateBvn(bvn: string) {
    await delay(1200);
    return { isValid: bvn.length === 11, message: "BVN validated successfully" };
}

// ─── Dynamic Zod Schema ───────────────────────────────────────────────────────

function buildSchema(sections: FormSection[]) {
    const shape: Record<string, z.ZodTypeAny> = {};

    sections.forEach((section) => {
        section.fields.forEach((field) => {
            let rule: z.ZodTypeAny;

            if (field.type === "number") {
                rule = field.required
                    ? z.string().min(1, `${field.label} is required`)
                    : z.string().optional();
            } else if (field.type === "select") {
                rule = field.required
                    ? z.string().min(1, `Please select ${field.label}`)
                    : z.string().optional();
            } else {
                rule = field.required
                    ? z.string().min(1, `${field.label} is required`)
                    : z.string().optional();
            }

            if (field.validation?.pattern) {
                rule = z
                    .string()
                    .regex(new RegExp(field.validation.pattern), field.validation.message);
            }

            shape[field.name] = rule;
        });
    });

    return z.object(shape);
}

// ─── Step Indicator Component ─────────────────────────────────────────────────

function StepIndicator({
    currentStep,
    sections,
}: {
    currentStep: number;
    sections: FormSection[];
}) {
    return (
        <div className="flex items-center justify-center gap-0 mb-8 mt-4">
            {sections.map((section, index) => {
                const stepNum = index + 1;
                const isCompleted = currentStep > stepNum;
                const isActive = currentStep === stepNum;

                return (
                    <React.Fragment key={section.sectionId}>
                        <div className="flex flex-col items-center gap-1">
                            <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${isCompleted
                                    ? "bg-green-500 text-white"
                                    : isActive
                                        ? "bg-[#2A2D7C] text-white"
                                        : "bg-gray-200 text-gray-400"
                                    }`}
                            >
                                {isCompleted ? (
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                    </svg>
                                ) : (
                                    stepNum
                                )}
                            </div>
                            <span
                                className={`text-[10px] font-poppins whitespace-nowrap ${isActive ? "text-[#2A2D7C] font-semibold" : "text-gray-400"
                                    }`}
                            >
                                {section.title}
                            </span>
                        </div>

                        {index < sections.length - 1 && (
                            <div
                                className={`h-[2px] w-16 mb-4 transition-all duration-300 ${currentStep > stepNum ? "bg-green-500" : "bg-gray-200"
                                    }`}
                            />
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
}

// ─── Dynamic Field Renderer ───────────────────────────────────────────────────

function RenderField({
    field,
    register,
    control,
    errors,
    watch,
    setValue,
    bvnValidated,
    setBvnValidated,
}: {
    field: FormField;
    register: any;
    control: any;
    errors: any;
    watch: any;
    setValue: any;
    bvnValidated?: boolean;
    setBvnValidated?: (v: boolean) => void;
}) {
    const [verifyingBvn, setVerifyingBvn] = useState(false);
    const watchAge = watch("ageConfirmation");

    // BVN field with validate button
    if (field.name === "bvn") {
        return (
            <div className="flex flex-col gap-1">
                <label className="text-sm text-foreground font-poppins">{field.label}</label>
                <div className="w-full flex">
                    <input
                        type="text"
                        {...register(field.name)}
                        placeholder={field.placeholder}
                        className="w-full rounded-l-lg bg-card border border-border px-3 py-3 text-sm outline-none"
                    />
                    <button
                        type="button"
                        onClick={async () => {
                            const bvnValue = watch("bvn");
                            if (!bvnValue || bvnValue.length !== 11) {
                                toast.error("Please enter a valid 11-digit BVN");
                                return;
                            }
                            setVerifyingBvn(true);
                            try {
                                const result = await validateBvn(bvnValue);
                                if (result.isValid) {
                                    toast.success("BVN validated successfully");
                                    setBvnValidated?.(true);
                                } else {
                                    toast.error("Invalid BVN");
                                    setBvnValidated?.(false);
                                }
                            } catch {
                                toast.error("Error validating BVN");
                            } finally {
                                setVerifyingBvn(false);
                            }
                        }}
                        className="px-3 py-2 bg-[#2A2D7C] text-white rounded-r-lg text-sm w-[130px] flex items-center justify-center"
                    >
                        {verifyingBvn ? (
                            <ClipLoader size={18} color="#ffffff" />
                        ) : bvnValidated ? (
                            <span className="flex items-center gap-1">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                                Verified
                            </span>
                        ) : (
                            "Validate"
                        )}
                    </button>
                </div>
                {errors[field.name] && (
                    <div className="flex gap-2 items-center">
                        <Image src="/icons/info 1.svg" alt="info" width={16} height={16} />
                        <span className="text-[#2A2D7C] italic text-sm">{errors[field.name]?.message}</span>
                    </div>
                )}
            </div>
        );
    }

    // Age confirmation with consent note
    if (field.name === "ageConfirmation") {
        return (
            <div className="flex flex-col gap-2">
                <SelectInput
                    label={field.label}
                    name={field.name}
                    control={control}
                    options={field.options || []}
                    placeholder="Select"
                    error={errors[field.name]}
                />
                {watchAge === "yes" && (
                    <div className="flex gap-2 items-center">
                        <Image src="/icons/info 1.svg" alt="info" width={16} height={16} />
                        <p className="text-sm text-[#2A2D7C] italic">
                            You are hereby consenting you are of legal age
                        </p>
                    </div>
                )}
            </div>
        );
    }

    // Phone field
    if (field.type === "phone") {
        return (
            <PhoneInputField
                value={watch(field.name)}
                onChange={(v) => setValue(field.name, v, { shouldValidate: true })}
                error={errors[field.name]}
            />
        );
    }

    // Select field
    if (field.type === "select") {
        return (
            <SelectInput
                label={field.label}
                name={field.name}
                control={control}
                options={field.options || []}
                placeholder={field.placeholder || `Select ${field.label}`}
                error={errors[field.name]}
            />
        );
    }

    // Date field
    if (field.type === "date") {
        return (
            <DateInput
                name={field.name}
                label={field.label}
                control={control}
                error={errors[field.name]}
            />
        );
    }

    // Textarea field
    if (field.type === "textarea") {
        return (
            <div className="flex flex-col gap-1">
                <label className="text-sm font-poppins text-foreground">{field.label}</label>
                <textarea
                    {...register(field.name)}
                    placeholder={field.placeholder}
                    rows={3}
                    className={`border border border-border bg-card px-3 py-3 rounded-lg outline-none resize-none text-sm ${errors[field.name] ? "border-red-400" : "border-border"
                        }`}
                />
                {field.helper && (
                    <span className="text-xs text-gray-400 font-poppins">{field.helper}</span>
                )}
                {errors[field.name] && (
                    <span className="text-red-500 text-sm">{errors[field.name]?.message}</span>
                )}
            </div>
        );
    }

    // Number field
    if (field.type === "number") {
        return (
            <div className="flex flex-col gap-1">
                <label className="text-sm font-poppins text-foreground">{field.label}</label>
                <input
                    type="number"
                    {...register(field.name)}
                    placeholder={field.placeholder}
                    min={field.min}
                    disabled={field.disabled}
                    defaultValue={field.defaultValue}
                    className={`border px-3 py-3 rounded-lg outline-none text-sm ${errors[field.name] ? "border-red-400" : "border-border"
                        } ${field.disabled ? "bg-gray-50 text-gray-500" : ""}`}
                />
                {field.helper && (
                    <span className="text-xs text-gray-400 font-poppins">{field.helper}</span>
                )}
                {errors[field.name] && (
                    <span className="text-red-500 text-sm">{errors[field.name]?.message}</span>
                )}
            </div>
        );
    }

    // Default: Text field
    return (
        <TextInput
            label={field.label}
            placeholder={field.placeholder || ""}
            error={errors[field.name]}
            register={register(field.name)}
        />
    );
}

// ─── Pair fields side by side ─────────────────────────────────────────────────

const SIDE_BY_SIDE_PAIRS: string[][] = [
    ["firstName", "lastName"],
    ["gender", "dob"],
    ["startDate", "endDate"],
];

function groupFields(fields: FormField[]) {
    const result: Array<FormField | [FormField, FormField]> = [];
    const used = new Set<string>();

    fields.forEach((field, i) => {
        if (used.has(field.name)) return;

        const pair = SIDE_BY_SIDE_PAIRS.find(
            (p) => p[0] === field.name && fields.find((f) => f.name === p[1])
        );

        if (pair) {
            const partnerField = fields.find((f) => f.name === pair[1]);
            if (partnerField && !used.has(partnerField.name)) {
                result.push([field, partnerField]);
                used.add(field.name);
                used.add(partnerField.name);
                return;
            }
        }

        result.push(field);
        used.add(field.name);
    });

    return result;
}

// ─── Main Content Component ───────────────────────────────────────────────────

const LoanApplicationForm: React.FC = () => {
    const router = useRouter();
    const searchParams = useSearchParams();
    const loanTypeId = searchParams.get("loanTypeId") || "nysc_loan";

    const [currentStep, setCurrentStep] = useState(1);
    const [formConfig, setFormConfig] = useState<FormConfig | null>(null);
    const [isLoadingConfig, setIsLoadingConfig] = useState(true);
    const [bvnValidated, setBvnValidated] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        watch,
        setValue,
        trigger,
        formState: { errors, isSubmitting },
    } = useForm<Record<string, any>>({
        mode: "onChange",
    });

    // Load form config from backend
    useEffect(() => {
        fetchFormConfig(loanTypeId)
            .then((config) => setFormConfig(config))
            .catch(() => toast.error("Failed to load form. Please try again."))
            .finally(() => setIsLoadingConfig(false));
    }, [loanTypeId]);

    const sections = formConfig?.sections ?? [];
    const currentSection = sections[currentStep - 1];
    const isLastStep = currentStep === sections.length;

    // Validate current step fields before moving forward
    const handleNext = async () => {
        if (!currentSection) return;

        const fieldNames = currentSection.fields.map((f) => f.name);

        // BVN must be validated before proceeding
        if (
            fieldNames.includes("bvn") &&
            !bvnValidated
        ) {
            toast.error("Please validate your BVN before continuing");
            return;
        }

        const isValid = await trigger(fieldNames);
        if (isValid) {
            setCurrentStep((prev) => prev + 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
            toast.error("Please fill all required fields correctly");
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            setCurrentStep((prev) => prev - 1);
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    };

    const onSubmit = async (data: Record<string, any>) => {
        try {
            const result = await submitApplication(data);

            if (result.success && result.data.eligible) {
                toast.success("Application submitted! Checking your eligibility...");

                // Pass eligibility data to loan amount page
                const params = new URLSearchParams({
                    eligible: result.data.eligibleAmount.toString(),
                    min: result.data.minAmount.toString(),
                    max: result.data.maxAmount.toString(),
                    loanTypeId,
                    applicationId: result.data.applicationId,
                });

                router.push(`/dashboard/loans/loan-amount?${params.toString()}`);
            } else {
                toast.error("Your salary does not meet the minimum requirement");
            }
        } catch {
            toast.error("Failed to submit application. Please try again.");
        }
    };

    // ── Loading state ────────────────────────────────────────────────────────────
    if (isLoadingConfig) {
        return (
            <div className="flex flex-col items-center justify-center h-screen gap-4">
                <ClipLoader size={36} color="#2A2D7C" />
                <p className="text-sm text-gray-500 font-poppins">Loading application form...</p>
            </div>
        );
    }

    if (!formConfig || sections.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-screen gap-4 px-8 text-center">
                <p className="text-gray-600 font-poppins">
                    Failed to load the application form. Please go back and try again.
                </p>
                <button
                    onClick={() => router.back()}
                    className="text-[#2A2D7C] underline text-sm"
                >
                    Go Back
                </button>
            </div>
        );
    }

    const groupedFields = groupFields(currentSection.fields);

    return (
        <div>
            <HeaderWithBack
                title={formConfig.loanTypeName}
                subtitle="Fill the details below to apply for loan"
            />

            <div className="px-4 pb-10">
                {/* Step Indicator */}
                <StepIndicator currentStep={currentStep} sections={sections} />

                {/* Section Header */}
                <div className="mb-6">
                    <h2 className="font-semibold text-primary-text text-lg font-poppins">
                        {currentSection.title}
                    </h2>
                    <p className="text-sm text-gray-500 font-poppins mt-1">
                        {currentSection.description}
                    </p>
                </div>

                {/* Dynamic Form Fields */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col gap-6"
                >
                    {groupedFields.map((item, idx) => {
                        // Paired side-by-side fields
                        if (Array.isArray(item)) {
                            return (
                                <div key={idx} className="flex gap-3 w-full">
                                    {item.map((field) => (
                                        <div key={field.name} className="flex-1 min-w-0">
                                            <RenderField
                                                field={field}
                                                register={register}
                                                control={control}
                                                errors={errors}
                                                watch={watch}
                                                setValue={setValue}
                                                bvnValidated={bvnValidated}
                                                setBvnValidated={setBvnValidated}
                                            />
                                        </div>
                                    ))}
                                </div>
                            );
                        }

                        // Single full-width field
                        return (
                            <RenderField
                                key={item.name}
                                field={item}
                                register={register}
                                control={control}
                                errors={errors}
                                watch={watch}
                                setValue={setValue}
                                bvnValidated={bvnValidated}
                                setBvnValidated={setBvnValidated}
                            />
                        );
                    })}

                    {/* Navigation Buttons */}
                    <div className="flex gap-3 mt-8">
                        {currentStep > 1 && (
                            <button
                                type="button"
                                onClick={handleBack}
                                className="flex-1 border border-[#2A2D7C] text-[#2A2D7C] py-3 rounded-xl font-semibold font-poppins"
                            >
                                Back
                            </button>
                        )}

                        {isLastStep ? (
                            <div className="flex-1">
                                <PrimaryButton type="submit" loading={isSubmitting}>
                                    Submit
                                </PrimaryButton>
                            </div>
                        ) : (
                            <button
                                type="button"
                                onClick={handleNext}
                                className="flex-1 bg-[#2A2D7C] text-white py-3 rounded-xl font-semibold font-poppins"
                            >
                                Next Step →
                            </button>
                        )}
                    </div>

                    {/* Step count helper */}
                    <p className="text-center text-xs text-gray-400 font-poppins">
                        Step {currentStep} of {sections.length}
                    </p>
                </form>
            </div>
        </div>
    );
};

// ─── Default Export with Suspense Wrapper ─────────────────────────────────────

const LoanApplicationPage = () => {
    return (
        <Suspense fallback={
            <div className="flex flex-col items-center justify-center h-screen gap-4">
                <ClipLoader size={36} color="#2A2D7C" />
                <p className="text-sm text-gray-500 font-poppins">Loading application...</p>
            </div>
        }>
            <LoanApplicationForm />
        </Suspense>
    );
};

export default LoanApplicationPage;