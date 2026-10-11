import svcPrewedding from "@/assets/svc-prewedding.jpg";
import { ConsultationForm } from "@/components/ConsultationForm";
import { Reveal } from "@/components/Reveal";

export function ConsultationSection() {
  return (
    <section id="consultation" className="mx-auto max-w-7xl px-5 max-[1360px]:!pl-16 py-24 lg:px-8 lg:py-32">
      <div className="grid items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal kind="left">
          <div className="cinematic-theme relative h-full min-h-[420px] overflow-hidden">
            <img
              src={svcPrewedding}
              alt="Couple photographed at golden hour in an open field"
              width={1280}
              height={960}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="image-overlay-strong absolute inset-0" />
            <div className="relative z-10 flex h-full flex-col justify-end p-8 sm:p-12">
              <p className="label-eyebrow">Consultation</p>
              <h2 className="mt-5 text-3xl leading-tight tracking-tight sm:text-4xl">
                Let's Create Something Beautiful Together.
              </h2>
              <div className="gold-hairline mt-6 max-w-[140px]" />
              <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                Tell us about your event, your vision, and the moments you want captured. Our team
                will help you plan the perfect photography experience.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal kind="right">
          <div className="border border-border bg-card p-7 sm:p-10">
            <ConsultationForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
