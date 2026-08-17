"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function validateInquiry(form: {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  message: string;
}) {
  const errs: Record<string, string> = {};
  if (!form.firstName.trim()) errs.firstName = "First name is required";
  if (!form.lastName.trim()) errs.lastName = "Last name is required";
  if (form.phone.trim().length < 6) errs.phone = "Valid phone required";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errs.email = "Valid email required";
  if (form.message.trim().length < 5) errs.message = "Please enter a message";
  return errs;
}

type QuoteRequestFormProps = {
  variant?: "light" | "dark";
  className?: string;
};

export function QuoteRequestForm({ variant = "light", className = "" }: QuoteRequestFormProps) {
  const [form, setForm] = useState({ firstName: "", lastName: "", phone: "", email: "", message: "" });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [formSubmitted, setFormSubmitted] = useState(false);

  const isDark = variant === "dark";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validateInquiry(form);
    if (Object.keys(errs).length > 0) {
      setFormErrors(errs);
      return;
    }
    setFormErrors({});
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setForm({ firstName: "", lastName: "", phone: "", email: "", message: "" });
    }, 4000);
  };

  const fieldClass = isDark
    ? "rounded-full bg-background/10 border-background/20 text-background placeholder:text-background/50 focus-visible:ring-secondary h-11 text-base"
    : "rounded-full border-primary h-11 text-base";

  const textareaClass = isDark
    ? "flex w-full rounded-2xl border border-background/20 bg-background/10 px-4 py-3 text-base text-background placeholder:text-background/50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-secondary resize-none"
    : "flex w-full rounded-2xl border border-primary px-4 py-3 text-base focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary resize-none";

  return (
    <div className={className}>
      {formSubmitted ? (
        <div className="py-10 text-center">
          <div
            className={`mx-auto w-14 h-14 rounded-full flex items-center justify-center mb-4 ${
              isDark ? "bg-primary/20" : "bg-cream"
            }`}
          >
            <Send className={`h-6 w-6 ${isDark ? "text-secondary" : "text-primary"}`} />
          </div>
          <p className={`text-lg font-medium ${isDark ? "text-background" : "text-foreground"}`}>Thank you!</p>
          <p className={`text-base mt-1 ${isDark ? "text-background/70" : "text-muted-foreground"}`}>
            We will be in touch shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Input
                placeholder="First name"
                value={form.firstName}
                onChange={(e) => setForm((f) => ({ ...f, firstName: e.target.value }))}
                className={fieldClass}
              />
              {formErrors.firstName && (
                <p className={`text-xs mt-1 ${isDark ? "text-secondary" : "text-primary"}`}>
                  {formErrors.firstName}
                </p>
              )}
            </div>
            <div>
              <Input
                placeholder="Last name"
                value={form.lastName}
                onChange={(e) => setForm((f) => ({ ...f, lastName: e.target.value }))}
                className={fieldClass}
              />
              {formErrors.lastName && (
                <p className={`text-xs mt-1 ${isDark ? "text-secondary" : "text-primary"}`}>
                  {formErrors.lastName}
                </p>
              )}
            </div>
          </div>
          <div>
            <Input
              type="tel"
              placeholder="Phone number"
              value={form.phone}
              onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
              className={fieldClass}
            />
            {formErrors.phone && (
              <p className={`text-xs mt-1 ${isDark ? "text-secondary" : "text-primary"}`}>{formErrors.phone}</p>
            )}
          </div>
          <div>
            <Input
              type="email"
              placeholder="Email address"
              value={form.email}
              onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              className={fieldClass}
            />
            {formErrors.email && (
              <p className={`text-xs mt-1 ${isDark ? "text-secondary" : "text-primary"}`}>{formErrors.email}</p>
            )}
          </div>
          <div>
            <textarea
              placeholder="Tell us about your project..."
              rows={4}
              value={form.message}
              onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
              className={textareaClass}
            />
            {formErrors.message && (
              <p className={`text-xs mt-1 ${isDark ? "text-secondary" : "text-primary"}`}>{formErrors.message}</p>
            )}
          </div>
          <Button type="submit" size="lg" className="w-full uppercase tracking-[0.2em]">
            Send inquiry <Send className="h-5 w-5" />
          </Button>
        </form>
      )}
    </div>
  );
}
