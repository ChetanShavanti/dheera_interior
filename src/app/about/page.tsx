import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, ShieldCheck, Users } from "lucide-react";
import { TEAM_ACTIVITIES, WHY_TRUST_US } from "@/data/content";

export const metadata: Metadata = {
  title: "About Us — PCCOE Civil Engineer Co-Founders",
  description:
    "Dheera Interiors is co-founded by Civil Engineers from Pimpri Chinchwad College of Engineering (PCCOE), backed by a full in-house team delivering turnkey homes across Pune & PCMC.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-3xl">
        <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent-text)]">
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          PCCOE Pune Alumni Co-Founders
        </p>
        <h1 className="mt-5 font-heading text-4xl font-semibold leading-tight text-[var(--color-text)] sm:text-5xl lg:text-6xl">
          Engineered Interiors. Delivered by One Dedicated Team.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[var(--color-text-muted)] sm:text-lg">
          Dheera was co-founded by{" "}
          <strong className="font-semibold text-[var(--color-text)]">
            Civil Engineers from Pimpri Chinchwad College of Engineering (PCCOE)
          </strong>{" "}
          with one simple promise: make beautiful, durable home interiors
          accessible starting at <strong className="text-[var(--color-text)]">₹4 Lakhs</strong>{" "}
          — without hidden costs, dampness surprises, or contractor chaos.
        </p>
      </div>

      {/* Why Engineering Matters */}
      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {WHY_TRUST_US.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
          >
            <ShieldCheck className="h-5 w-5 text-[var(--color-sage)]" aria-hidden="true" />
            <h2 className="mt-3 font-heading text-2xl font-semibold text-[var(--color-text)]">
              {item.title}
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-muted)]">
              {item.line}
            </p>
          </div>
        ))}
      </div>

      {/* Full In-House Team Grid */}
      <section className="mt-16 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-accent-text)]">
              <Users className="h-4 w-4" aria-hidden="true" />
              Professional Execution Team
            </p>
            <h2 className="mt-1 font-heading text-3xl font-semibold text-[var(--color-text)] sm:text-4xl">
              Every Activity Handled In-House
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[var(--color-sage)] px-5 py-2.5 text-xs font-semibold text-[var(--color-bg)] hover:bg-[var(--color-sage-hover)]"
          >
            Book Free Consultation
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM_ACTIVITIES.map((member) => (
            <div
              key={member.role}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-5"
            >
              <h3 className="font-heading text-2xl font-semibold text-[var(--color-text)]">
                {member.role}
              </h3>
              <p className="mt-1.5 text-xs text-[var(--color-text-muted)]">
                {member.scope}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
