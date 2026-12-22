export interface FormValues {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface TextFieldProps {
  name: keyof FormValues;
  label: string;
  type?: "text" | "email" | "password";
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
}
