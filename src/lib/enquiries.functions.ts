import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .min(7)
    .max(20)
    .regex(/^[+\d][\d\s-]*$/),
  email: z.string().trim().email().max(255),
  eventType: z.string().trim().min(2).max(80),
  eventDate: z.string().trim().min(1).max(30),
  location: z.string().trim().min(2).max(160),
  message: z.string().trim().max(1000).optional().default(""),
});

/** Saves every enquiry so none are lost, regardless of email/WhatsApp delivery. */
export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => enquirySchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        name: data.name,
        phone: data.phone,
        email: data.email,
        event_type: data.eventType,
        event_date: data.eventDate,
        location: data.location,
        message: data.message,
      })
      .select("id")
      .single();
    if (error) {
      console.error("Failed to save enquiry:", error);
      throw new Error("Could not save your enquiry. Please try again.");
    }
    return { id: row.id };
  });
