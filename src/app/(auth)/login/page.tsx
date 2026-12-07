import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/home/AuthForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Login",
  description: "Sign in to access free educational PDFs and your digital library.",
  path: "/login",
  noIndex: true,
});

export default function LoginPage() {
  return (
    <>
      <PageHero
        label="Account"
        title="Login"
        description="Sign in to continue. Real authentication will be connected later — demo login is available now."
      />
      <section className="section-space">
        <Container className="max-w-md">
          <AuthForm mode="login" />
          <p className="mt-6 text-center text-sm text-slate-600">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-semibold text-primary">
              Sign Up
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
