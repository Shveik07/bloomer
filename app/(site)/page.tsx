"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Flower from "@/public/flower.png";
import Image from "next/image";
import Dashboard from "@/public/dashboard.png";
import { useUser } from "@/context/AuthContext";
import { useTranslation } from "react-i18next";

export default function LandingPage() {
  const { user } = useUser();
  const { t } = useTranslation();

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-background to-secondary/20">
      {/* Header */}
      {user && (
        <div className="w-full flex justify-center py-4">
          <Link href="/dashboard" className="w-full max-w-2xl mx-4">
            <div className="flex items-center justify-between px-6 py-2 rounded-full border border-orange-300 bg-orange-50 hover:bg-orange-100 transition-colors cursor-pointer">
              <span className="text-sm text-black">
                {t('landing.welcomeBack')}{" "}
                <span className="font-medium text-black">
                  {user.firstName} {user.lastName}
                </span>
              </span>
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-black">
                  {t('landing.goToDashboard')}
                </p>
                <ArrowRight className="h-4 w-4 text-black" />
              </div>
            </div>
          </Link>
        </div>
      )}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto grid grid-cols-3 h-16 items-center px-4 md:px-8">
          <div className="flex items-center gap-2">
            <Image src={Flower} alt={t('common.bloomer')} width="24" height="24" />
            <span className="text-xl font-bold">{t('common.bloomer')}</span>
          </div>

          <nav className="hidden md:flex items-center gap-6 justify-center">
            <Link
              href="#pricing"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t('common.pricing')}
            </Link>
            <Link
              href=""
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t('common.features')}
            </Link>
            <Link
              href=""
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t('common.about')}
            </Link>
            <Link
              href=""
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              {t('common.contactUs')}
            </Link>
          </nav>

          <div className="flex items-center gap-3 justify-end">
            {!user && (
              <Button asChild variant="ghost" className="cursor-pointer">
                <Link href="/sign-in">{t('common.signIn')}</Link>
              </Button>
            )}
            <Button className="cursor-pointer">{t('common.bookDemo')}</Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-4 md:px-8 pt-20 pb-16">
        <div className="max-w-xl mx-auto text-center space-y-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight" dangerouslySetInnerHTML={{ __html: t('landing.hero.title') }} />

          <p className="text-muted-foreground max-w-xl mx-auto">
            {t('landing.hero.description')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button asChild size="lg">
              <Link href="/sign-up">
                {t('landing.hero.upgradeButton')}
                <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Product Screenshot */}
      <section className="w-full px-4 md:px-8 pb-20">
        <div className="max-w-6xl mx-auto relative">
          {/* Glow effect */}
          <div className="absolute -top-1 -left-1 -right-1 h-[96%] bg-gradient-to-r from-red-400 to-orange-300 rounded-xl blur-xl opacity-20" />
          <div className="relative rounded-xl border-t border-r border-l bg-card shadow-2xl overflow-hidden">
            {/* Placeholder for product screenshot */}
            <Image src={Dashboard} alt="Dashboard" className="w-full h-full" />
            {/* Fade out overlay at the bottom */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background via-background/50 to-transparent pointer-events-none" />
            {/* <div className="aspect-[16/10] bg-gradient-to-br from-primary/10 via-secondary/20 to-accent/10 flex items-center justify-center">
              <div className="text-center space-y-4 p-8">
                <div className="text-6xl">📊</div>
                <p className="text-muted-foreground text-lg">
                  Product Screenshot Placeholder
                </p>
                <p className="text-sm text-muted-foreground max-w-md mx-auto">
                  Replace this section with your dashboard screenshot showing
                  customer management, campaigns, and automation features
                </p>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      {/* <section className="w-full px-4 md:px-8 pb-20">
        <div className="max-w-6xl mx-auto text-center space-y-8">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
            <div className="text-xl font-semibold">Chicky Blooms</div>
            <div className="text-xl font-semibold">Lincoln Florist</div>
          </div>
        </div>
      </section> */}

      {/* Comparison Section */}
      <section className="w-full px-4 md:px-8 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* The Old Way */}
            {/* <div className="space-y-6 p-8 rounded-2xl bg-gradient-to-br from-muted/50 to-muted/30 border border-border/50">
              <div className="flex items-center gap-3 pb-2">
                <div className="h-10 w-10 rounded-xl bg-destructive/10 flex items-center justify-center">
                  <X className="h-5 w-5 text-destructive" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  The Old Way
                </h3>
              </div>
              <div className="space-y-3">
                {[
                  "Scattered customer data across multiple tools",
                  "Manual campaign creation that takes hours",
                  "No visibility into customer engagement metrics",
                  "Repetitive tasks consuming valuable time",
                  "Disconnected marketing channels causing confusion",
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-4 rounded-xl bg-background/60 border border-border/40 backdrop-blur-sm"
                  >
                    <div className="mt-0.5 shrink-0">
                      <div className="h-5 w-5 rounded-full bg-destructive/10 flex items-center justify-center">
                        <X className="h-3.5 w-3.5 text-destructive" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div> */}

            {/* The Bloomer Way */}
            {/* <div className="space-y-6 p-8 rounded-2xl bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 border-2 border-primary/30 shadow-lg shadow-primary/5 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />

              <div className="relative">
                <div className="flex items-center gap-3 pb-2">
                  <Image src={Flower} alt="Flower" width="40" height="40" />
                  <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                    The Bloomer Way
                  </h3>
                </div>
                <div className="space-y-3">
                  {[
                    "Unified customer hub with all data in one place",
                    "AI-powered campaigns that launch in minutes",
                    "Real-time analytics and engagement insights",
                    "Smart automation that works while you sleep",
                    "Seamless multi-channel orchestration from one platform",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 p-4 rounded-xl bg-background/80 border border-primary/20 backdrop-blur-sm hover:border-primary/40 hover:bg-background/90 transition-all duration-200"
                    >
                      <div className="mt-0.5 shrink-0">
                        <div className="h-5 w-5 rounded-full bg-primary/20 flex items-center justify-center">
                          <Check className="h-3.5 w-3.5 text-primary" />
                        </div>
                      </div>
                      <p className="text-sm font-medium text-foreground leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="w-full px-4 md:px-8 pb-20 scroll-mt-20">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {t('landing.pricing.title')}
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('landing.pricing.subtitle')}
            </p>
          </div>

          <div className="relative rounded-2xl bg-gradient-to-br from-primary/5 via-background to-primary/5 border-2 border-primary/20 shadow-2xl overflow-hidden">
            {/* Decorative glow effects */}
            <div className="absolute -top-20 -right-20 h-60 w-60 bg-gradient-to-br from-red-400 to-orange-300 rounded-full blur-3xl opacity-10" />
            <div className="absolute -bottom-20 -left-20 h-60 w-60 bg-gradient-to-br from-orange-300 to-red-400 rounded-full blur-3xl opacity-10" />

            <div className="relative p-8 md:p-12">
              {/* Header */}
              <div className="mb-8 space-y-3">
                <div className="inline-flex items-center gap-2 mb-2">
                  <Image src={Flower} alt={t('common.bloomer')} width={32} height={32} />
                  <h2 className="text-xl md:text-2xl font-bold">
                    {t('landing.pricing.productName')}
                  </h2>
                </div>
                <p className="text-muted-foreground max-w-2xl">
                  {t('landing.pricing.productDescription')}
                </p>
              </div>

              {/* Pricing */}
              <div className="text-center mb-8 pb-8 border-b border-border/50">
                <div className="flex items-baseline justify-center gap-2 mb-2">
                  <span className="text-5xl md:text-6xl font-bold">{t('landing.pricing.price')}</span>
                  <span className="text-xl text-muted-foreground">{t('landing.pricing.period')}</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {t('landing.pricing.billing')}
                </p>
                <div className="mt-6">
                  <Button asChild size="lg" className="px-8">
                    <Link href="/sign-up">
                      {t('common.getStarted')}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-6">
                <p className="text-center text-base font-semibold text-foreground">
                  {t('landing.pricing.featuresTitle')}
                </p>

                <div className="grid md:grid-cols-2 gap-x-8 gap-y-4 max-w-3xl mx-auto">
                  {(t('landing.pricing.features', { returnObjects: true }) as string[]).map((feature: string, index: number) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground font-medium">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Image src={Flower} alt={t('common.bloomer')} width={24} height={24} />
              <span className="text-lg font-bold">{t('common.bloomer')}</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {t('footer.tagline')}
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t('footer.product')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary">
                  {t('footer.features')}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  {t('footer.pricing')}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  {t('footer.integrations')}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t('footer.company')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#" className="hover:text-primary">
                  {t('footer.aboutUs')}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  {t('footer.careers')}
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-primary">
                  {t('footer.blog')}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t('footer.legal')}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/privacy" className="hover:text-primary">
                  {t('footer.privacyPolicy')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-primary">
                  {t('footer.termsOfService')}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
