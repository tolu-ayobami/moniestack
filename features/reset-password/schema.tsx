import { z } from "zod";

const passwordRegex = {
  capital: /[A-Z]/,
  lowercase: /[a-z]/,
  number: /\d/,
  special: /[@$!%*?&]/,
};

export const resetPasswordSchema = z.object({
  password: z.string()
    .min(8, "Password must be at least 8 characters")
    .regex(passwordRegex.capital, "Must contain a capital letter")
    .regex(passwordRegex.lowercase, "Must contain a lowercase letter")
    .regex(passwordRegex.number, "Must contain a number")
    .regex(passwordRegex.special, "Must contain a special character"),
  confirmPassword: z.string().min(1, "Confirm password is required")
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords must match",
  path: ["confirmPassword"]
});

export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
