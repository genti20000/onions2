"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function EmailSignup({ dark = false }: { dark?: boolean }) {
  const [submitted, setSubmitted] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form onSubmit={submit} className="mt-9 max-w-md">
      <label htmlFor="email" className="sr-only">Email address</label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          required
          type="email"
          id="email"
          placeholder="Email address"
          className={cn(
            "h-[52px] flex-1 border bg-transparent px-4 text-sm outline-none transition-colors duration-300",
            dark
              ? "border-white/30 text-canvas placeholder:text-white/45 focus:border-white"
              : "border-[#cdc9c2] focus:border-ink",
          )}
        />
        <Button type="submit" className={dark ? "bg-canvas text-ink hover:bg-white" : undefined}>Notify me</Button>
      </div>
      {submitted && (
        <p role="status" className={cn("mt-4 text-sm", dark ? "text-[#bbb6ae]" : "text-muted")}>
          Thank you. You will hear about early access first.
        </p>
      )}
    </form>
  );
}
