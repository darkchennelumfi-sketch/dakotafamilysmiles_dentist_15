"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, Check, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { messageSchema, type MessageInput } from "@/lib/forms";
import { cn } from "@/lib/utils";

const defaults: MessageInput = {
  name: "",
  email: "",
  phone: "",
  status: "new",
  message: "",
  consent: false,
};

export function MessageForm({ className }: { className?: string }) {
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const form = useForm<MessageInput>({
    resolver: zodResolver(messageSchema),
    defaultValues: defaults,
    mode: "onTouched",
  });

  const onSubmit = async (values: MessageInput) => {
    setState("submitting");
    try {
      const response = await fetch("/api/appointment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, service: "patient-forms", day: "any", time: "any" }),
      });
      if (!response.ok) throw new Error("Request failed");
      setState("success");
      form.reset(defaults);
    } catch {
      setState("error");
    }
  };

  if (state === "success") {
    return (
      <div className={cn("rounded-2xl border border-sage-deep/30 bg-paper p-8", className)}>
        <span className="grid size-12 place-items-center rounded-full bg-sage/35 text-pine">
          <Check className="size-5" />
        </span>
        <h3 className="mt-5 font-display text-2xl tracking-[-0.03em] text-ink">
          Your details are on their way.
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">
          The team will follow up if anything else is needed before your visit.
        </p>
        <Button className="mt-5" variant="outline" onClick={() => setState("idle")}>
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className={cn("rounded-2xl border border-sand bg-paper p-5 md:p-7", className)}
      noValidate
    >
      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-clay">
        Send your details
      </p>
      <h3 className="mt-2 font-display text-2xl tracking-[-0.03em] text-ink">
        A note before your visit.
      </h3>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="forms-name">Full name</Label>
          <Input id="forms-name" placeholder="Your name" {...form.register("name")} />
          <ErrorText message={form.formState.errors.name?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="forms-email">Email</Label>
          <Input id="forms-email" type="email" placeholder="you@example.com" {...form.register("email")} />
          <ErrorText message={form.formState.errors.email?.message} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="forms-phone">Phone</Label>
          <Input id="forms-phone" type="tel" placeholder="701-000-0000" {...form.register("phone")} />
          <ErrorText message={form.formState.errors.phone?.message} />
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label>New or returning patient?</Label>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: "new", label: "New patient" },
              { value: "returning", label: "Returning patient" },
            ].map((option) => (
              <label
                key={option.value}
                className={cn(
                  "cursor-pointer rounded-xl border px-4 py-3 text-center text-sm transition",
                  form.watch("status") === option.value
                    ? "border-clay bg-clay/[0.07] text-ink"
                    : "border-ink/12 text-ink/65 hover:border-ink/25",
                )}
              >
                <input
                  type="radio"
                  value={option.value}
                  className="sr-only"
                  {...form.register("status")}
                />
                {option.label}
              </label>
            ))}
          </div>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <Label htmlFor="forms-message">How can we help?</Label>
          <Textarea
            id="forms-message"
            placeholder="Questions, concerns, or anything you would like the team to know."
            {...form.register("message")}
          />
          <ErrorText message={form.formState.errors.message?.message} />
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Checkbox
          id="forms-consent"
          label="I agree that the team may contact me about this message."
          {...form.register("consent")}
        />
        <ErrorText message={form.formState.errors.consent?.message} />
      </div>

      {state === "error" ? (
        <p className="mt-4 flex items-start gap-2 rounded-lg bg-clay/[0.08] p-3 text-xs text-clay-deep">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          Something went wrong. Please call the practice instead.
        </p>
      ) : null}

      <Button type="submit" className="mt-6 w-full" disabled={state === "submitting"}>
        {state === "submitting" ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Sending
          </>
        ) : (
          <>
            Send message <Send className="size-4" />
          </>
        )}
      </Button>
      <p className="mt-3 text-center text-[0.62rem] text-ink/65">
        This form is for non-urgent details. For pain or a dental emergency, call 701-751-7300.
      </p>
    </form>
  );
}

function ErrorText({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="flex items-center gap-1.5 text-[0.68rem] text-clay-deep" role="alert">
      <AlertCircle className="size-3" /> {message}
    </p>
  );
}
