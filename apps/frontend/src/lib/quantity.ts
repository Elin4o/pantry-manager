import { z } from "zod";

export const parseQuantity = (value: string): number =>
  Number(value.replace(",", "."));

export const quantitySchema = (message: string) =>
  z
    .string()
    .regex(/^\d{1,7}([.,]\d{1,3})?$/, message)
    .refine((value) => parseQuantity(value) > 0, message);
