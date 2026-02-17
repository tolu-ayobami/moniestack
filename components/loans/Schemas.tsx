import { z } from "zod";

// employment-details schema
export const personalInfoSchema = z.object({
    organization: z
        .string()
        .min(1, "organization name is required"),

    employerName: z
        .string()
        .min(2, "Employer name is required"),

    startDate: z
        .string()
        .min(1, "Start date is required"),

    endDate: z
        .string()
        .min(1, "End date is required"),

    positionHeld: z
        .string()
        .min(2, "Position is required"),

    industry: z
        .string()
        .min(2, "Industry is required"),
});

export type FormData = z.infer<typeof personalInfoSchema>;


// loan-amount schema
export const createLoanSchema = (min: number, max: number) =>
    z.object({
        loanAmount: z
            .string()
            .min(1, "Enter loan amount")
            .refine((val) => Number(val) >= min, `Minimum loan amount is ₦${min}`)
            .refine((val) => Number(val) <= max, `Maximum loan amount is ₦${max}`),

        duration: z.string().min(1, "Select duration"),

        repaymentDate: z
            .string()
            .refine((value) => {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return new Date(value) >= today;
            }, "Repayment date cannot be in the past"),
    });

export type LoanFormData = z.infer<ReturnType<typeof createLoanSchema>>;


//loan-repayment
export const loanSchema = z.object({
    duration: z.string().min(1, "Select duration"),
    repaymentSchedule: z
        .object({
            label: z.string(),
            price: z.number(),
        })
        .nullable()
        .refine(val => val !== null && !!val.label, "Select a repayment schedule"),

    repaymentDate: z
        .string()
        .refine((value) => {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const picked = new Date(value);
            return picked >= today;
        }, "Repayment date cannot be in the past"),
});



export type repayloanFormData = z.infer<typeof loanSchema>;



//new-card
export const CardSchema = z.object({
    cardNumber: z
        .string()
        .min(16, "Card number must be at least 16 digits")
        .max(16, "Card number must be 16 digits")
        .regex(/^[0-9]+$/, "Only numbers allowed"),

    expiry: z
        .string()
        .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Format must be MM/YY"),

    cvv: z
        .string()
        .min(3, "CVV must be 3 digits")
        .max(3, "CVV must be 3 digits")
        .regex(/^[0-9]+$/, "Only numbers allowed"),
});

export type CardFormType = z.infer<typeof CardSchema>;



//personal-info
export const personalSchema = z.object({
    ageConfirmation: z.enum(["yes", "no"]),
    gender: z.enum(["male", "female"]),
    email: z.string().email("Invalid email address"),
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    phone: z.string().min(10, "Invalid phone number"),
    bvn: z
        .string()
        .length(11, "BVN must be exactly 11 digits")
        .regex(/^[0-9]+$/, "BVN must be numeric"),
    dob: z.string().min(1, "Date of birth is required").refine((val) => {
        const birthDate = new Date(val);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();

        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        return age >= 18;
    }, { message: "You must be at least 18 years old" }),
}).refine((data) => data.ageConfirmation === "yes", {
    message: "You must be at least 18 years old",
    path: ["ageConfirmation"],
});

export type personalinfoform = z.infer<typeof personalSchema>;


// repaymentmodal schema
export const repaymentSchema = z
    .object({
        option: z.enum(["45000", "25000", "other"], {
            message: "Please select a repayment option",
        }),
        otherAmount: z.string().optional(),
    })
    .superRefine((data, ctx) => {
        if (data.option === "other") {
            if (!data.otherAmount) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "Amount is required",
                    path: ["otherAmount"],
                });
                return;
            }

            const num = Number(data.otherAmount);
            if (isNaN(num) || num < 1000) {
                ctx.addIssue({
                    code: z.ZodIssueCode.custom,
                    message: "Enter a valid amount (min ₦1,000)",
                    path: ["otherAmount"],
                });
            }
        }
    });


export type RepaymentSchema = z.infer<typeof repaymentSchema>;


