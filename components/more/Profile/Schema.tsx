
import { z } from "zod";


export const schema = z.object({
    firstName: z.string().min(1, "First name is required"),
    lastName: z.string().min(1, "Last name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().min(10, "Invalid phone number"),
    nin: z.string().length(11, "NIN must be 11 digits"),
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
    state: z.string().min(2, "State is required"),
    address: z.string().min(2, "Address is required"),
});

export type FormData = z.infer<typeof schema>;
