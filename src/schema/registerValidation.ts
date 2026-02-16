import * as z from "zod";

export const schema = z
  .object({
    name: z
      .string()
      .nonempty("this field required")
      .min(3, "min length must be at least 3 char")
      .max(10, "max length must be at most 10 char"),

    email: z
      .string()
      .nonempty("this field required")
      .email("invalid mail"),

    password: z
      .string()
      .nonempty("this field required")
      .min(6, "password must be at least 6 chars"),

    rePassword: z.string().nonempty("this field required"),

    phone: z
      .string()
      .regex(/^01[0125][0-9]{8}$/, "invalid phone number"),
  })
  .refine((data) => data.password === data.rePassword, {
    path: ["rePassword"],
    message: "password and rePassword must be the same",
  });
