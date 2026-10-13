import { useServerFn } from "@tanstack/react-start";
import { ChevronDown, Phone, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { BrandAnchor, BrandButton } from "@/components/BrandButton";
import { submitEnquiry } from "@/lib/enquiries.functions";
import { services, site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[+\d][\d\s-]*$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(255),
  eventType: z.string().trim().min(2, "Please select an event type").max(80),
  eventDate: z.string().trim().min(1, "Please choose a date").max(30),
  location: z.string().trim().min(2, "Please enter a location").max(160),
  message: z.string().trim().max(1000).optional().default(""),
});

type Values = z.infer<typeof schema>;
type Errors = Partial<Record<keyof Values, string>>;

const empty: Values = {
  name: "",
  phone: "",
  email: "",
  eventType: "",
  eventDate: "",
  location: "",
  message: "",
};

const fieldClass =
  "w-full rounded-[25px] border border-input bg-background/60 px-5 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 transition-all duration-300 focus:border-gold focus:bg-background focus:outline-none focus:ring-2 focus:ring-gold/25 hover:border-gold/50";

/**
 * Builds the enquiry payload. Swap `deliver` for an email/API call later —
 * the WhatsApp handoff is intentionally isolated here.
 */
function buildMessage(values: Values) {
  return [
    "Hello UB Capture Photography,",
    "",
    "I would like to book a photography consultation.",
    "",
    `Name: ${values.name}`,
    `Phone: ${values.phone}`,
    `Email: ${values.email}`,
    `Event Type: ${values.eventType}`,
    `Event Date: ${values.eventDate}`,
    `Location: ${values.location}`,
    `Message: ${values.message || "-"}`,
  ].join("\n");
}

export function ConsultationForm({
  submitLabel = "Request a Consultation",
  serviceLabel = "Event Type",
  className,
  showPrivacyNote = false,
}: {
  submitLabel?: string;
  serviceLabel?: string;
  className?: string;
  showPrivacyNote?: boolean;
}) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const saveEnquiry = useServerFn(submitEnquiry);

  const set = (key: keyof Values, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Values;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      toast.error("Please complete the highlighted fields.");
      return;
    }

    // Open the WhatsApp tab synchronously so pop-up blockers allow it.
    const waWindow = window.open("about:blank", "_blank");
    setSubmitting(true);
    try {
      await saveEnquiry({ data: parsed.data });
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
    const link = whatsappLink(buildMessage(parsed.data));
    if (waWindow) {
      waWindow.opener = null;
      waWindow.location.href = link;
    } else {
      window.open(link, "_blank", "noopener,noreferrer");
    }
    toast.success("Thank you! Your enquiry has been received — continuing on WhatsApp.");
    setValues(empty);
  };

  return (
    <form onSubmit={onSubmit} className={cn("space-y-5", className)} noValidate>
      <div className="mb-2 flex items-center gap-4">
        <p className="label-eyebrow">Enquiry Form</p>
        <span className="h-px flex-1 bg-gold/40" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name}>
          <input
            className={fieldClass}
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            maxLength={100}
            placeholder="Your name"
            autoComplete="name"
          />
        </Field>
        <Field label="Phone Number" error={errors.phone}>
          <input
            className={fieldClass}
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            maxLength={20}
            placeholder="+91 00000 00000"
            autoComplete="tel"
          />
        </Field>
      </div>

      <Field label="Email" error={errors.email}>
        <input
          className={fieldClass}
          value={values.email}
          onChange={(e) => set("email", e.target.value)}
          maxLength={255}
          placeholder="you@email.com"
          autoComplete="email"
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={serviceLabel} error={errors.eventType}>
          <div className="relative">
            <select
              className={cn(fieldClass, "appearance-none pr-11")}
              value={values.eventType}
              onChange={(e) => set("eventType", e.target.value)}
            >
              <option value="">Select an option</option>
              {services.map((service) => (
                <option key={service.key} value={service.title}>
                  {service.title}
                </option>
              ))}
              <option value="Other">Other</option>
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-gold-contrast" strokeWidth={1.5} />
          </div>
        </Field>
        <Field label="Event Date" error={errors.eventDate}>
          <input
            type="date"
            className={fieldClass}
            value={values.eventDate}
            onChange={(e) => set("eventDate", e.target.value)}
          />
        </Field>
      </div>

      <Field label="Location" error={errors.location}>
        <input
          className={fieldClass}
          value={values.location}
          onChange={(e) => set("location", e.target.value)}
          maxLength={160}
          placeholder="City or venue"
        />
      </Field>

      <Field label="Message" error={errors.message}>
        <textarea
          rows={4}
          className={cn(fieldClass, "resize-none")}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          maxLength={1000}
          placeholder="Tell us about your vision"
        />
      </Field>

      <div className="flex flex-wrap gap-4 pt-2">
        <BrandButton type="submit" disabled={submitting} className="min-h-12 flex-1 sm:flex-none">
          {submitting ? "Sending…" : submitLabel}
        </BrandButton>
        <BrandAnchor href={site.phoneHref} variant="outline" className="min-h-12 flex-1 sm:flex-none">
          <Phone className="size-4" />
          Call Now
        </BrandAnchor>
      </div>
      {showPrivacyNote ? (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <ShieldCheck className="size-4 shrink-0 text-gold-contrast" strokeWidth={1.5} />
          We respect your privacy. Your details are safe with us.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string | undefined;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-[0.62rem] tracking-[0.24em] text-muted-foreground uppercase">
        {label}
      </span>
      {children}
      {error ? <span className="mt-1.5 block text-xs text-destructive">{error}</span> : null}
    </label>
  );
}
