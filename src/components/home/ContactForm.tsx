"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email address."),
  message: z.string().min(10, "Please enter a message of at least 10 characters."),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async () => {
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 600));
    setStatus("success");
    reset();
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-[12px] border border-border bg-white p-6 shadow-card md:p-8"
      noValidate
    >
      <Input
        label="Full name"
        placeholder="Your name"
        error={errors.name?.message}
        {...register("name")}
      />
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        error={errors.email?.message}
        {...register("email")}
      />
      <div>
        <label
          htmlFor="message"
          className="mb-2 block text-sm font-medium text-primary-text"
        >
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className="w-full rounded-xl border border-border bg-white px-4 py-3 text-primary-text outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
          placeholder="How can we help?"
          {...register("message")}
        />
        {errors.message ? (
          <p className="mt-1.5 text-sm text-error" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>
      <Button type="submit" disabled={status === "loading"} className="w-full">
        {status === "loading" ? "Sending..." : "Send Message"}
      </Button>
      {status === "success" ? (
        <p className="text-sm text-success" role="status">
          Message validated successfully. Contact delivery is not connected yet
          — this is a frontend demo confirmation only.
        </p>
      ) : null}
    </form>
  );
}
