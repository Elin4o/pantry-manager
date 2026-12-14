import { z } from "zod";

const PATTERN = /^\d{1,7}([.,]\d{1,3})?$/;

export const parseQuantity = (value: string): number =>
  Number(value.replace(",", "."));

export const isValidQuantity = (value: string): boolean =>
  PATTERN.test(value) && parseQuantity(value) > 0;

export const quantitySchema = (message: string) =>
  z.string().refine(isValidQuantity, message);
