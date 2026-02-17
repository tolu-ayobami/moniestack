import { z } from "zod";

const passwordRegex = {
    capital: /[A-Z]/,
    lowercase: /[a-z]/,
    number: /\d/,
    special: /[@$!%*?&]/,
    minLength: /.{8,}/
};

export const schema = z.object({
    oldPassword: z.string().min(1, "Old password is required"),
    newPassword: z.string()
        .min(8, "Password must be at least 8 characters")
        .regex(passwordRegex.capital, "Must contain a capital letter")
        .regex(passwordRegex.lowercase, "Must contain a lowercase letter")
        .regex(passwordRegex.number, "Must contain a number")
        .regex(passwordRegex.special, "Must contain a special character"),
    confirmPassword: z.string().min(1, "Confirm password is required")
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"]
});

export type FormData = z.infer<typeof schema>;