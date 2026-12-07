import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="bg-secondary text-white">
      <div className="container-site flex h-10 items-center justify-center text-center">
        <p className="text-xs font-medium sm:text-sm">
          Explore free educational PDFs —{" "}
          <Link
            href="/signup"
            className="font-semibold underline underline-offset-2 transition hover:text-accent"
          >
            Sign up to start reading!
          </Link>
        </p>
      </div>
    </div>
  );
}
