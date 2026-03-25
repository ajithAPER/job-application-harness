import { z } from "zod";

export const FormFieldTypeSchema = z.enum([
  "textbox",
  "combobox",
  "checkbox",
  "radio",
  "file",
  "multi-select",
]);

export type FormFieldType = z.infer<typeof FormFieldTypeSchema>;

export const FormFieldSchema = z.object({
  label: z.string(),
  ref: z.string(),
  type: FormFieldTypeSchema,
  value: z.string(),
  required: z.boolean(),
  options: z.array(z.string()).optional(),
});

export type FormField = z.infer<typeof FormFieldSchema>;

export const FormDataSchema = z.object({
  formUrl: z.string().url(),
  generatedAt: z.string(),
  atsType: z.enum(["greenhouse", "lever", "workday", "linkedin", "other"]),
  fields: z.array(FormFieldSchema),
  notes: z.array(z.string()).optional(),
});

export type FormData = z.infer<typeof FormDataSchema>;
