import { ValueTransformer } from 'typeorm';

export const decimalTransformer: ValueTransformer = {
  to: (v?: number | null) => v,
  from: (v: string | null) => (v === null ? null : Number(v)),
};
