import {whitespaceRegex } from "@/utils/common-utils";
import z from "zod";

export const LoginSchema = z
  .object({
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(64, "Password is too large")
      // .regex(passwordRegex.lowercase, "Must contain a lowercase letter")
      // .regex(passwordRegex.uppercase, "Must contain an uppercase letter")
      // .regex(passwordRegex.number, "Must contain a number")
      // .regex(passwordRegex.special, "Must contain a special character")
      .regex(whitespaceRegex, "Spaces are not allowed"),

    email: z.string().trim().toLowerCase().email("Invalid email address"),
  })

export type LoginType = z.infer<typeof LoginSchema>;
