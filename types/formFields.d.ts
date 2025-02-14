import { RegisterValidation } from "@/schemas";

export type RegisterFormFields = z.infer<typeof RegisterValidation>;
