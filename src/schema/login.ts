import * as z from "zod";

export const schemaa = z
  .object({
    
    email: z
      .string()
      .nonempty("this field required") 
      .email("invalid mail"),

    password: z
      .string()
      .nonempty("this field required")
      .min(6, "password must be at least 6 chars"),

    
  })
  
