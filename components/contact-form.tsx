"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form className="space-y-5 py-9" onSubmit={submit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-xs uppercase tracking-[0.12em]">Name</label>
          <input id="contact-name" required className="h-12 w-full border border-mist bg-transparent px-4 focus:border-ink focus:outline-none" />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-xs uppercase tracking-[0.12em]">Email</label>
          <input id="contact-email" type="email" required className="h-12 w-full border border-mist bg-transparent px-4 focus:border-ink focus:outline-none" />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-2 block text-xs uppercase tracking-[0.12em]">Message</label>
        <textarea id="contact-message" required rows={6} className="w-full resize-none border border-mist bg-transparent p-4 focus:border-ink focus:outline-none" />
      </div>
      <Button type="submit">Send message</Button>
      {sent && <p role="status" className="text-sm text-muted">Message prepared. Customer support integration can be connected before launch.</p>}
    </form>
  );
}
