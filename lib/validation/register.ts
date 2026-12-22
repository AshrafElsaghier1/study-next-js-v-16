import * as yup from "yup";
import type { FormValues } from "@/types/forms";

export const registerSchema: yup.ObjectSchema<FormValues> = yup.object({
  fullName: yup
    .string()
    .trim()
    .required("Enter your full name.")
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Full name must be 80 characters or fewer."),
  email: yup
    .string()
    .trim()
    .required("Enter your email address.")
    .email("Enter a valid email address.")
    .max(254, "Email address must be 254 characters or fewer."),
  password: yup
    .string()
    .required("Enter a password.")
    .min(8, "Password must be at least 8 characters.")
    .max(72, "Password must be 72 characters or fewer."),
  confirmPassword: yup
    .string()
    .required("Confirm your password.")
    .oneOf([yup.ref("password")], "Passwords must match."),
});
