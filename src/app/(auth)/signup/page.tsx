import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/home/AuthForm";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Sign Up",
  description:
    "Create a demo account to explore free educational PDFs on Student Book Agency.",
  path: "/signup",
  noIndex: true,
});

export default function SignupPage() {
  return (
    <>
      <PageHero
        label="Account"
        title="Sign Up"
        description="Create a demo account to explore free educational PDFs. Real authentication will be connected later."
      />
      <section className="section-space">
        <Container className="max-w-md">
          <AuthForm mode="signup" />
          <p className="mt-6 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-primary">
              Login
            </Link>
          </p>
        </Container>
      </section>
    </>
  );
}
