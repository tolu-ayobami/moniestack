
import { z } from "zod";

const passwordRegex = {
    capital: /[A-Z]/,
    lowercase: /[a-z]/,
    number: /\d/,
    special: /[@$!%*?&]/,
    minLength: /.{8,}/
};

export const schema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().min(9, "Invalid phone number"),
    //nin: z.string().length(11, "NIN must be 11 digits"),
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
    userType: z.enum(["FEDERAL_GOVT", "STATE_GOVT", "NYSC", "SELF_EMPLOYED"], {
        message: "Please select what best describes you"
    }),
    consent: z.boolean().refine(val => val === true, {
        message: "You must agree before continuing"
    }),
    password: z.string()
        .min(8, "Password must be at least 8 characters")
        .regex(passwordRegex.capital, "Must contain a capital letter")
        .regex(passwordRegex.lowercase, "Must contain a lowercase letter")
        .regex(passwordRegex.number, "Must contain a number")
        .regex(passwordRegex.special, "Must contain a special character"),
    confirmPassword: z.string().min(1, "Confirm password is required")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords must match",
    path: ["confirmPassword"]
});

export type FormData = z.infer<typeof schema>;

export { passwordRegex };