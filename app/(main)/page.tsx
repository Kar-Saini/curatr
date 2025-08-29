"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();
  return (
    <section className="py-20 lg:py-32 text-center max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6 font-[family-name:var(--font-playfair)]">
        Organize Your Digital World{" "}
        <span className="text-primary">Smartly</span>
      </h1>
      <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 leading-relaxed">
        The intelligent bookmark manager that learns from your habits. Save,
        organize, and find your content faster than ever before.
      </p>
      <Button
        size="lg"
        className="text-lg px-8 py-6 cursor-pointer"
        onClick={() => router.push("/dashboard")}
      >
        Get Going
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </section>
  );
}
