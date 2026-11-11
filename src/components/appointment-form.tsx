"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowLeft, ArrowRight, Check, Loader2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { categories } from "@/lib/services";
import { practice } from "@/lib/site";
import { appointmentSchema, type AppointmentInput } from "@/lib/forms";
import { cn } from "@/lib/utils";

type FormValues = AppointmentInput;

const defaults: FormValues = {
  service: "",
  day: "",
  time: "",
  status: "new",
  name: "",
  email: "",
  phone: "",
  message: "",
  consent: false,
};

const steps = [
  { label: "Visit", fields: ["service", "day", "time"] as const },
  { label: "About you", fields: ["status", "name", "email", "phone"] as const },
  { label: "Finish", fields: ["message", "consent"] as const },
];

const dayOptions = [
  { value: "any", label: "Any weekday" },
  { value: "monday", label: "Monday" },
  { value: "tuesday", label: "Tuesday" },
  { value: "wednesday", label: "Wednesday" },
  { value: "thursday", label: "Thursday" },
  { value: "friday", label: "Friday" },
];

const timeOptions = [
  { value: "morning", label: "Morning" },
  { value: "midday", label: "Midday" },
  { value: "afternoon", label: "Afternoon" },
  { value: "any", label: "Any time" },
];

const serviceLabels = new Map<string, string>([
  ["not-sure", "Not sure yet"],
  ["general-checkup", "General checkup or cleaning"],
  ...categories.flatMap((category) =>
    category.treatments.map(
      (treatment) =>
        [`${category.slug}/${treatment.slug}`, treatment.name] as const,
    ),
  ),
]);

function optionLabel(
  options: ReadonlyArray<{ value: string; label: string }>,
  value: string,
) {
  return options.find((option) => option.value === value)?.label ?? value;
}

const storageKey = "dfs-appointment-draft";

export function AppointmentForm({ className }: { className?: string }) {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const form = useForm<FormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: defaults,
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const {
    register,
    handleSubmit,
    control,
    trigger,
    watch,
    reset,
    formState: { errors },
  } = form;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<FormValues>;
        reset({ ...defaults, ...parsed, consent: false });
      }
    } catch {
      // A corrupt draft should never block the form.
    }
  }, [reset]);

  useEffect(() => {
    const subscription = watch((values) => {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify({ ...values, consent: false }));
      } catch {
        // Storage may be unavailable (private mode); the form still works.
      }
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  const next = async () => {
    const valid = await trigger(steps[step].fields as unknown as (keyof FormValues)[]);
    if (valid) setStep((value) => Math.min(value + 1, steps.length - 1));
  };

  const onSubmit = async (values: FormValues) => {
    setState("submitting");
    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("Request failed");
      setState("success");
      reset(defaults);
      window.localStorage.removeItem(storageKey);
    } catch {
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div className={cn("rounded-2xl border border-sage-deep/30 bg-paper p-7 md:p-9", className)}>
        <span className="grid size-14 place-items-center rounded-full bg-sage/35 text-pine">
          <Check className="size-6" />
        </span>
        <h2 className="mt-6 font-display text-3xl tracking-[-0.035em] text-ink">
          Request received.
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/65">
          Thank you. This is a request, not a confirmed appointment — the team will
          contact you to agree on a time. If you need to speak with someone sooner,
          call the practice.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="pine">
            <a href={practice.phoneHref}>
              <Phone className="size-4" /> {practice.phone}
            </a>
          </Button>
          <Button variant="outline" onClick={() => setState("idle")}>
            Send another request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("rounded-2xl border border-sand bg-paper p-5 md:p-8", className)}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
            Appointment request
          </p>
          <h2 className="mt-2 font-display text-2xl tracking-[-0.03em] text-ink md:text-[1.8rem]">
            Tell us a little about your visit.
          </h2>
        </div>
        <span className="hidden shrink-0 rounded-full border border-sand px-3 py-1 text-[0.6rem] uppercase tracking-[0.14em] text-ink/65 sm:block">
          Step {step + 1} of 3
        </span>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2" aria-hidden="true">
        {steps.map((item, index) => (
          <div key={item.label}>
            <div
              className={cn(
                "h-1 rounded-full transition-colors duration-300",
                index <= step ? "bg-clay" : "bg-sand",
              )}
            />
            <p
              className={cn(
                "mt-2 text-[0.58rem] font-semibold uppercase tracking-[0.14em]",
                index <= step ? "text-ink/65" : "text-ink/65",
              )}
            >
              0{index + 1} · {item.label}
            </p>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-7" noValidate>
        {step === 0 ? (
          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="service">What can we help with?</Label>
              <Controller
                control={control}
                name="service"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="service" aria-invalid={!!errors.service}>
                      <SelectValue placeholder="Choose a service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="not-sure">Not sure yet</SelectItem>
                      <SelectItem value="general-checkup">
                        General checkup or cleaning
                      </SelectItem>
                      {categories.map((category) => (
                        <ServiceGroup key={category.slug} label={category.name}>
                          {category.treatments.map((treatment) => (
                            <SelectItem
                              key={treatment.slug}
                              value={`${category.slug}/${treatment.slug}`}
                            >
                              {treatment.name}
                            </SelectItem>
                          ))}
                        </ServiceGroup>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              <FieldError message={errors.service?.message} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="day">Preferred day</Label>
                <Controller
                  control={control}
                  name="day"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="day" aria-invalid={!!errors.day}>
                        <SelectValue placeholder="Any weekday" />
                      </SelectTrigger>
                      <SelectContent>
                        {dayOptions.map((day) => (
                          <SelectItem key={day.value} value={day.value}>
                            {day.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError message={errors.day?.message} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Preferred time</Label>
                <Controller
                  control={control}
                  name="time"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger id="time" aria-invalid={!!errors.time}>
                        <SelectValue placeholder="Choose a window" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeOptions.map((time) => (
                          <SelectItem key={time.value} value={time.value}>
                            {time.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError message={errors.time?.message} />
              </div>
            </div>
            <p className="text-[0.68rem] leading-relaxed text-ink/65">
              Preferred times are a starting point. Friday hours end at 1:00 p.m.
            </p>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="space-y-5">
            <div className="space-y-2">
              <Label>Are you a new or returning patient?</Label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "new", label: "New patient" },
                  { value: "returning", label: "Returning patient" },
                ].map((option) => (
                  <label
                    key={option.value}
                    className={cn(
                      "cursor-pointer rounded-xl border px-4 py-3 text-center text-sm transition",
                      watch("status") === option.value
                        ? "border-clay bg-clay/[0.07] text-ink"
                        : "border-ink/12 text-ink/65 hover:border-ink/25",
                    )}
                  >
                    <input
                      type="radio"
                      value={option.value}
                      className="sr-only"
                      {...register("status")}
                    />
                    {option.label}
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" autoComplete="name" placeholder="Your name" {...register("name")} aria-invalid={!!errors.name} />
              <FieldError message={errors.name?.message} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" {...register("email")} aria-invalid={!!errors.email} />
                <FieldError message={errors.email?.message} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" type="tel" autoComplete="tel" placeholder="701-000-0000" {...register("phone")} aria-invalid={!!errors.phone} />
                <FieldError message={errors.phone?.message} />
              </div>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="message">Anything we should know? (optional)</Label>
              <Textarea
                id="message"
                placeholder="A concern, a question, or anything that would make your visit easier."
                {...register("message")}
              />
              <FieldError message={errors.message?.message} />
            </div>

            <div className="rounded-xl border border-sand bg-cream/50 p-4">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-ink/65">
                Your request
              </p>
              <p className="mt-2 text-sm text-ink/70">
                {watch("name") || "Your name"} ·{" "}
                {watch("status") === "new" ? "New patient" : "Returning patient"}
              </p>
              <p className="text-xs text-ink/65">
                {optionLabel(dayOptions, watch("day"))} ·{" "}
                {optionLabel(timeOptions, watch("time"))} ·{" "}
                {serviceLabels.get(watch("service")) ?? watch("service")}
              </p>
            </div>

            <div className="space-y-2">
              <Checkbox
                id="consent"
                label="I agree that the team may contact me about this request."
                {...register("consent")}
              />
              <FieldError message={errors.consent?.message} />
            </div>

            <p className="text-[0.65rem] leading-relaxed text-ink/65">
              This form sends a request, not a confirmed appointment. Draft details
              are saved on this device until you submit or clear your browser.
            </p>

            {state === "error" ? (
              <p className="flex items-start gap-2 rounded-lg bg-clay/[0.08] p-3 text-xs text-clay-deep">
                <AlertCircle className="mt-0.5 size-4 shrink-0" />
                Something went wrong sending the request. Please call {practice.phone}.
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-7 flex items-center justify-between gap-3 border-t border-sand pt-5">
          <Button
            type="button"
            variant="ghost"
            onClick={() => setStep((value) => Math.max(value - 1, 0))}
            disabled={step === 0}
            className={cn(step === 0 && "invisible")}
          >
            <ArrowLeft className="size-4" /> Back
          </Button>

          {step < 2 ? (
            <Button type="button" onClick={next}>
              Continue <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Button type="submit" disabled={state === "submitting"}>
              {state === "submitting" ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Sending
                </>
              ) : (
                <>
                  Send request <ArrowRight className="size-4" />
                </>
              )}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="flex items-center gap-1.5 text-[0.68rem] text-clay-deep" role="alert">
      <AlertCircle className="size-3" /> {message}
    </p>
  );
}

function ServiceGroup({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <p className="px-3 pb-1 pt-2 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-ink/65">
        {label}
      </p>
      {children}
    </div>
  );
}
