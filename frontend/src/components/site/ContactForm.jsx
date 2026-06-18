import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    inquiry_type: "consulting",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await api.post("/contact", form);
      toast.success("Thank you. I'll be in touch within 48 hours.");
      setForm({ name: "", email: "", company: "", inquiry_type: "consulting", message: "" });
    } catch (err) {
      toast.error("Could not send. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-6" data-testid="contact-form">
      <div className="grid sm:grid-cols-2 gap-6">
        <div className="grid gap-2">
          <Label htmlFor="name">Full name *</Label>
          <Input
            id="name"
            data-testid="contact-name-input"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            placeholder="Your full name"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="email">Work email *</Label>
          <Input
            id="email"
            type="email"
            data-testid="contact-email-input"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="grid gap-2">
          <Label htmlFor="company">Company</Label>
          <Input
            id="company"
            data-testid="contact-company-input"
            value={form.company}
            onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
            placeholder="Optional"
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="inquiry">Nature of inquiry</Label>
          <Select
            value={form.inquiry_type}
            onValueChange={(v) => setForm((f) => ({ ...f, inquiry_type: v }))}
          >
            <SelectTrigger id="inquiry" data-testid="contact-inquiry-select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="consulting" data-testid="inquiry-consulting">Consulting / Fractional</SelectItem>
              <SelectItem value="executive_role" data-testid="inquiry-executive">Executive role (FT / Remote)</SelectItem>
              <SelectItem value="speaking" data-testid="inquiry-speaking">Speaking & Coaching</SelectItem>
              <SelectItem value="general" data-testid="inquiry-general">General enquiry</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="message">Message *</Label>
        <Textarea
          id="message"
          rows={6}
          data-testid="contact-message-input"
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          placeholder="Tell me about your business, the moment you're in, and what you'd like to explore."
        />
      </div>

      <Button type="submit" disabled={submitting} className="rounded-full px-8 self-start" size="lg" data-testid="contact-submit-btn">
        {submitting ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}
