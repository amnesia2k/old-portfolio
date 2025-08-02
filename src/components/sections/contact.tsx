import React from "react";
import { Button } from "../ui/button";
import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <div className="px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="mb-4 text-3xl font-bold lg:text-4xl">
          Anything in Mind?
        </h2>
        <h3 className="mb-8 text-2xl font-bold lg:text-3xl">Let&apos;s Talk</h3>
        <p className="mx-auto mb-8 max-w-2xl text-lg">
          Have a project in mind or just want to chat about technology? I&apos;d
          love to hear from you and discuss how we can work together.
        </p>
        <Button asChild className="rounded-full px-8! py-5! text-lg">
          <a href="mailto:tilewaolatoye17@gmail.com">
            <Mail className="mr-2 h-5 w-5" />
            Send me an email
          </a>
        </Button>
      </div>
    </div>
  );
}
