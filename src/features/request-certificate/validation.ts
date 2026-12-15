import { z } from "zod";
import dayjs from "dayjs";
import { getPlainText } from "../../utils/html";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

export const certificateSchema = z.object({
  address_to: z
    .string()
    .trim()
    .min(1, "Address is required.")
    .regex(
      /^[a-zA-Z0-9\s]+$/,
      "Address must contain only letters and numbers.",
    ),

  purpose: z
    .string()
    .refine(
      (value) => getPlainText(value).length >= 50,
      "Purpose must contain at least 50 characters.",
    ),

  issued_on: z
    .string()
    .min(1, "Issued on is required")
    .refine((value) => {
      const date = dayjs(value, "YYYY-MM-DD", true);

      return date.isValid() && date.isAfter(dayjs(), "day");
    }, "Issued on must be a valid future date"),

  employee_id: z
    .string()
    .trim()
    .min(1, "Employee ID is required.")
    .regex(/^\d+$/, "Employee ID must contain only digits."),
});

export type CertificateFormValues = z.infer<typeof certificateSchema>;

export const certificateFormDefaults: CertificateFormValues = {
  address_to: "",
  purpose: "",
  issued_on: "",
  employee_id: "",
};
