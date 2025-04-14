import { z } from "zod";

export const digitalcardFilterSchema = z.object({
  type: z.object({
    id: z.string(),
    name: z.string(),
  }),
  search: z.string(),
  startDate: z.date().nullable(),
  endDate: z.date().nullable(),
});

export type DigitalcardFilterType = z.infer<typeof digitalcardFilterSchema>;
