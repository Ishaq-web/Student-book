"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { Reveal } from "@/components/ui/Reveal";

const schema = z.object({
  email: z
    .string()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address."),
});

type FormValues = z.infer<typeof schema>;

export function NewsletterSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  const [message, setMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("loading");
    setMessage(null);

    try {
      // Frontend-only demo: no newsletter service is configured yet.
      await new Promise((resolve) => setTimeout(resolve, 700));
      void values.email;
      setStatus("success");
      setMessage(
        "Thanks! Your email looks valid. Newsletter storage is not connected yet — this is a frontend demo confirmation only.",
      );
      reset();
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="section-space bg-primary-light">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-[28px] font-semibold text-primary-text md:text-[32px]">
              Stay Ahead in Your Learning Journey
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Subscribe to receive updates on new arrivals, educational
              resources, free PDFs and special offers.
            </p>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-start"
              noValidate
            >
              <div className="flex-1 text-left">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  aria-label="Email address"
                  error={errors.email?.message}
                  {...register("email")}
                />
              </div>
              <Button
                type="submit"
                className="sm:mt-0 sm:min-w-[140px]"
                disabled={status === "loading"}
              >
                {status === "loading" ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>

            {message ? (
              <p
                className={`mt-4 text-sm ${
                  status === "error" ? "text-error" : "text-success"
                }`}
                role="status"
              >
                {message}
              </p>
            ) : null}

            <p className="mt-4 text-xs text-slate-500">
              By subscribing, you agree to our{" "}
              <Link href="/about#privacy" className="font-medium text-primary underline">
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
