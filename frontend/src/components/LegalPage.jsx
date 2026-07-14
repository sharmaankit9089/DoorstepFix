import React from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingCTA } from "./FloatingCTA";

export const LegalPage = ({ title, children }) => {
  return (
    <div className="min-h-screen bg-brand-black text-white">
      <Header />
      <main className="pt-32 pb-20">
        <div className="mx-auto max-w-4xl px-4 md:px-8">
          <h1 className="font-display font-black text-4xl md:text-6xl mb-12 border-b border-brand-border pb-8">
            {title}
          </h1>
          <div className="prose prose-invert max-w-none text-brand-muted leading-relaxed space-y-6">
            {children}
          </div>
        </div>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
};
