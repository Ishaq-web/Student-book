"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

const authSchema = z.object({
  name: z.string(),
  email: z
    .string()
    .min(1, "Email address is required.")
    .email("Please enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

type AuthValues = z.infer<typeof authSchema>;

interface AuthFormProps {
  mode: "login" | "signup";
}

export function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { loginDemo } = useAuth();
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [nameError, setNameError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthValues>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: AuthValues) => {
    if (mode === "signup" && values.name.trim().length < 2) {
      setNameError("Please enter your full name.");
      return;
    }

    setNameError(null);
    setStatus("loading");
    await new Promise((resolve) => setTimeout(resolve, 600));

    const name =
      mode === "signup" && values.name.trim()
        ? values.name.trim()
        : "Demo Reader";

    loginDemo(values.email, name);
    setStatus("success");
    router.push("/free-pdfs");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5 rounded-[12px] border border-border bg-white p-6 shadow-card md:p-8"
      noValidate
    >
      <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-warning">
        Demo mode only. Real accounts and authentication are not connected yet.
      </div>

      {mode === "signup" ? (
        <Input
          label="Full name"
          autoComplete="name"
          error={nameError ?? undefined}
          {...register("name")}
        />
      ) : null}

      <Input
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register("email")}
      />

      <Input
        label="Password"
        type="password"
        autoComplete={mode === "signup" ? "new-password" : "current-password"}
        error={errors.password?.message}
        {...register("password")}
      />

      <Button type="submit" className="w-full" disabled={status === "loading"}>
        {status === "loading"
          ? mode === "signup"
            ? "Creating demo account..."
            : "Signing in..."
          : mode === "signup"
            ? "Create Demo Account"
            : "Sign In (Demo)"}
      </Button>

      {status === "success" ? (
        <p className="text-sm text-success" role="status">
          Demo session started. Redirecting...
        </p>
      ) : null}
    </form>
  );
}
