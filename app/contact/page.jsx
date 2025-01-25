"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useRef, useState } from "react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

export default function ContactPage() {
  const formRef = useRef();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = formRef.current;
    const { name, email, message } = form.elements;

    if (!name.value || !email.value || !message.value) {
      toast.error("All fields are required!");
      return;
    }

    setIsSubmitting(true);

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );
      toast.success("Email sent successfully!");
      form.reset();
    } catch (error) {
      toast.error(`Error: ${error.text || "Something went wrong!"}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {/* Desktop */}
      <div className="hidden xl:flex items-center justify-center gap-5">
        <div>
          <h3 className="text-primary dark:text-gray  lg:text-[48px] lg:leading-[64px] font-[700] w-[459px]">
            Get in Touch
          </h3>
          <p className="text-[16px] leading-[24px] text-primary dark:text-white lg:mt-[24px] w-[445px]">
            I’m always open to collaborating on exciting projects or discussing
            how I can help bring your ideas to life. Let’s create something
            amazing together!
          </p>
        </div>
        <div className="w-[500px]">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-10"
          >
            <Input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your Name"
              required
              className="border-[3px] border-black dark:border-white rounded-none"
            />
            <Input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your Email"
              required
              className="border-[3px] border-black dark:border-white rounded-none"
            />
            <Textarea
              name="message"
              placeholder="Enter your Message"
              className="border-[3px] border-black dark:border-white rounded-none"
            />
            <Button
              disabled={isSubmitting}
              className={`py-6 rounded-none text-md font-bold ${
                isSubmitting ? "bg-opacity-50 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>

      {/* Mobile/Tablets */}
      <div className="xl:hidden">
        <div className="flex flex-col mb-[60px] justify-center text-center">
          <div className="max-w-[400px] mx-auto flex flex-col gap-3">
            <h3 className="text-[24px] font-semibold">Get in Touch</h3>
            <p className="text-[14px] px-5">
              I’m always open to collaborating on exciting projects or
              discussing how I can help bring your ideas to life. Let’s create
              something amazing together!
            </p>
          </div>

          <div className="flex mx-auto items-center mt-5 pb-5">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="flex flex-col gap-10"
            >
              <Input
                type="text"
                id="name"
                name="name"
                placeholder="Enter your Name"
                required
                className="border-[3px] border-black dark:border-white rounded-none mx-auto w-[300px] sm:w-[400px]"
              />
              <Input
                type="email"
                id="email"
                name="email"
                placeholder="Enter your Email"
                required
                className="border-[3px] border-black dark:border-white rounded-none mx-auto w-[300px] sm:w-[400px]"
              />
              <Textarea
                name="message"
                placeholder="Enter your Message"
                className="border-[3px] border-black dark:border-white rounded-none mx-auto w-[300px] sm:w-[400px]"
              />
              <Button
                disabled={isSubmitting}
                className={`py-6 rounded-none text-md font-bold ${
                  isSubmitting ? "bg-opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
