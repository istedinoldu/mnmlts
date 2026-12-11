"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { CONTACT, SOCIAL, NAV_LINKS } from "@/lib/constants";
import { assetPath } from "@/lib/site";

const SocialLink = ({ url, label, icon }: { url: string; label: string; icon: React.ReactNode }) => (
  <a href={url} className="w-10 h-10 rounded-xl bg-brand-melts-800/60 flex items-center justify-center text-brand-melts-300 hover:text-white hover:bg-gradient-secondary transition-all" aria-label={label}>
    {icon}
  </a>
);

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-brand-melts-400/40">
      <div className="px-6 py-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <img
              src={assetPath("/images/logo.png")}
              alt={CONTACT.company}
              className="h-10 w-auto mb-6 drop-shadow-lg"
            />
            <p className="text-sm text-slate-400 leading-relaxed">
              minimelts, rengarenk tatlarıyla her tanesinde bir mutluluk sunuyor.
              -197°C kriyojenik teknoloji ile üretilen, yapay koruyucu içermeyen
              doyurucu dondurma deneyimi.
            </p>
          </div>

          <div>
            <h4 className="font-display text-white font-bold mb-6">Hızlı Erişim</h4>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-white font-bold mb-6">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-slate-400">
                <MapPin size={16} className="mt-0.5" />
                <p className="leading-none">{CONTACT.address}</p>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone size={16} />
                <p className="leading-none">{CONTACT.phone1}</p>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Phone size={16} />
                <p className="leading-none">{CONTACT.phone2}</p>
              </li>
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <Mail size={16} />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-white transition-colors">
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-white font-bold mb-6">Takip Et</h4>
            <p className="text-sm text-slate-400 mb-6">
              Sosyal medyada bizleri takip ederek rengarenk anlardan haberdar olun.
            </p>
            <div className="flex gap-3">
              <SocialLink url={SOCIAL.instagram} label="Instagram" icon={<span className="text-pink-500">📷</span>} />
              <SocialLink url={SOCIAL.twitter} label="Twitter" icon={<span className="text-blue-400">𝕏</span>} />
            </div>
          </div>
        </div>

        <div className="border-t border-brand-melts-400/40 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {currentYear} minimelts. Tüm hakları saklıdır.</p>
          <p>Geliştirilmiştir: Modern Web Tasarım</p>
        </div>
      </div>
    </footer>
  );
}