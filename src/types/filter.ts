import { z } from "zod";

export const digitalcardFilterSchema = z.object({
  searchType: z.object({
    id: z.string(),
    name: z.string(),
  }),
  searchKeyword: z.string(),
  startDate: z.date().nullable(),
  endDate: z.date().nullable(),
});

export type DigitalcardFilterType = z.infer<typeof digitalcardFilterSchema>;
