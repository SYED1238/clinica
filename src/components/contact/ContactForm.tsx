"use client";

import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully! We will get back to you shortly.");
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1.5">Full Name</label>
          <input
            id="contact-name"
            type="text"
            required
            className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
          <input
            id="contact-phone"
            type="tel"
            required
            className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
            placeholder="+91 98765 43210"
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1.5">Email</label>
        <input
          id="contact-email"
          type="email"
          required
          className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          placeholder="your@email.com"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1.5">Message</label>
        <textarea
          id="contact-message"
          rows={4}
          required
          className="w-full px-4 py-3 border border-border rounded-xl bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary resize-none transition-all"
          placeholder="How can we help you?"
        />
      </div>
      <Button type="submit" size="lg">Send Message</Button>
    </form>
  );
}
