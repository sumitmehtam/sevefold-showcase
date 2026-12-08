import Link from "next/link";
import { ArrowRight, Linkedin, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";
import { siteConfig } from "@/lib/seo";

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="section-shell grid gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-bold text-foreground">
            <span className="flex size-8 items-center justify-center rounded-md bg-primary text-sm text-white">
              R
            </span>
            RankAndCare
          </Link>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">
            Digital growth partner for doctors, clinics and healthcare businesses.
          </p>
          <div className="flex gap-2">
            {siteConfig.linkedinUrl ? (
              <Button asChild size="icon" variant="outline">
                <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin />
                </a>
              </Button>
            ) : null}
            <Button asChild size="icon" variant="outline">
              <a href={`mailto:${siteConfig.email}`} aria-label={`Email ${siteConfig.email}`}>
                <Mail />
              </a>
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">Services</h3>
          {services.slice(0, 5).map((service) => (
            <Link
              key={service.slug}
              className="text-sm text-muted-foreground hover:text-primary"
              href={`/${service.slug}`}
            >
              {service.title}
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-3">
          <h3 className="text-sm font-semibold">Company</h3>
          {[
            ["Case Studies", "/case-studies"],
            ["About", "/about"],
            ["Contact", "/contact"],
          ].map(([label, href]) => (
            <Link key={href} className="text-sm text-muted-foreground hover:text-primary" href={href}>
              {label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-start gap-3">
          <h3 className="text-sm font-semibold">Talk to Us</h3>
          <p className="text-sm leading-6 text-muted-foreground">
            Get a free review of your clinic&apos;s website, Google profile and patient follow-up.
          </p>
          <Button asChild size="sm">
            <Link href="/contact">
              Book Free Consultation
              <ArrowRight />
            </Link>
          </Button>
          <a className="text-sm text-muted-foreground hover:text-primary" href={`mailto:${siteConfig.email}`}>
            {siteConfig.email}
          </a>
        </div>
      </div>
      <div className="section-shell flex flex-col justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row">
        <p>© {new Date().getFullYear()} RankAndCare. All rights reserved.</p>
        <p>Built for healthcare growth teams.</p>
      </div>
    </footer>
  );
}
