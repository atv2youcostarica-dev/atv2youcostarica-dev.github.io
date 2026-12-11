import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { legalDocs, navLeft, navRight } from "@/config/navigation";
import { site } from "@/config/site";
import { Logo } from "@/components/brand/logo";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const legal = useTranslations("legalDocs");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container-site grid gap-14 py-20 md:grid-cols-12 md:py-24">
        <div className="md:col-span-3">
          <Logo className="text-[2rem]" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/65">{t("tagline")}</p>
          <p className="eyebrow mt-8 text-sand">{t("serviceArea")}</p>
        </div>

        <FooterColumn title={t("explore")} className="md:col-span-2">
          {[...navLeft.slice(1), navRight[0]!].map((item) => (
            <li key={item.key}>
              <Link href={item.href} className="link-line">
                {nav(item.key)}
              </Link>
            </li>
          ))}
        </FooterColumn>

        <FooterColumn title={t("company")} className="md:col-span-2">
          <li>
            <Link href="/about" className="link-line">{nav("about")}</Link>
          </li>
          <li>
            <Link href="/faqs" className="link-line">{nav("faqs")}</Link>
          </li>
          <li>
            <Link href="/contact" className="link-line">{nav("contact")}</Link>
          </li>
          <li>
            <Link href="/booking" className="link-line">{nav("bookNow")}</Link>
          </li>
        </FooterColumn>

        <FooterColumn title={t("contact")} className="md:col-span-3">
          <li>
            <WhatsAppLink location="footer" className="link-line">
              {site.whatsapp.display}
            </WhatsAppLink>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="link-line break-all">
              {site.email}
            </a>
          </li>
          <li>
            <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="link-line">
              @{site.instagram.handle}
            </a>
          </li>
        </FooterColumn>

        <FooterColumn title={t("legal")} className="md:col-span-2">
          {legalDocs.map((doc) => (
            <li key={doc}>
              <Link href={{ pathname: "/legal/[doc]", params: { doc } }} className="link-line">
                {legal(doc)}
              </Link>
            </li>
          ))}
        </FooterColumn>
      </div>

      <div className="border-t border-ivory/10">
        <div className="container-site flex flex-col gap-2 py-7 pb-24 text-xs text-ivory/50 sm:flex-row sm:justify-between lg:pb-7">
          <p>{t("rights", { year })}</p>
          <p>Nosara · Guanacaste · Costa Rica</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h2 className="eyebrow mb-6 text-sand">{title}</h2>
      <ul className="space-y-3 text-sm text-ivory/80">{children}</ul>
    </div>
  );
}
