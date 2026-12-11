"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, SOCIAL, SITE_NAME } from "@/lib/constants";
import { assetPath } from "@/lib/site";

const SocialLink = ({ url, label, icon }: { url: string; label: string; icon: React.ReactNode }) => (
  <a href={url} className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-1" aria-label={label}>
    {icon}
    <span className="sr-only">{label}</span>
  </a>
);

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-border/50">
      <div className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <img
            src={assetPath("/images/logo.png")}
            alt={SITE_NAME}
            className="h-10 w-auto drop-shadow-lg"
          />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/iletisim"
            className="px-4 py-2 rounded-xl bg-gradient-primary text-white font-medium shadow-lg shadow-brand-mini-600/30 hover:shadow-brand-mini-600/50 transition-all"
          >
            İletişim
          </Link>
          <div className="flex gap-3">
            <SocialLink url={SOCIAL.instagram} label="Instagram" icon={<span className="text-brand-mini-500">📷</span>} />
            <SocialLink url={SOCIAL.twitter} label="Twitter" icon={<span className="text-brand-melts-500">𝕏</span>} />
          </div>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-foreground"
          aria-label="Menü aç/kapat"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-b border-border/50">
          <div className="px-6 py-4 space-y-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-sm font-medium text-foreground py-2 transition-colors hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 flex gap-3">
              {Object.entries(SOCIAL).map(([key, url]) => (
                <a key={key} href={url} className="text-muted-foreground hover:text-primary transition-colors" aria-label={key}>
                  {key === "instagram" && <span className="text-brand-mini-500">📷</span>}
                  {key === "twitter" && <span className="text-brand-melts-500">𝕏</span>}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}