import { disclaimer } from "@/lib/content";
import { SITE } from "@/lib/site";
import Image from "next/image";
import { FacebookIcon, LinkedInIcon, WhatsAppIcon } from "./social-icons";

const socials = [
  { name: "Facebook", href: SITE.social.facebook, Icon: FacebookIcon, color: "bg-[#1877F2]" },
  { name: "LinkedIn", href: SITE.social.linkedin, Icon: LinkedInIcon, color: "bg-[#0A66C2]" },
  { name: "WhatsApp", href: SITE.whatsappUrl, Icon: WhatsAppIcon, color: "bg-[#25D366]" },
];

export default function Footer() {
  return (
    <footer className="bg-navy px-4 pb-24 pt-12 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
        <div>
          <Image src="/logo.webp" alt="" width={56} height={56} unoptimized className="rounded-lg" />
          <p className="mt-3 text-lg font-extrabold text-white">{SITE.name}</p>
          <p className="mt-3 text-sm leading-relaxed">
            FBR digital invoicing software by{" "}
            <a href={SITE.companyUrl} className="font-semibold text-sky-300 hover:underline">
              {SITE.company}
            </a>
            , a software company in Lahore, Pakistan.
          </p>
          <ul className="mt-5 flex gap-3">
            {socials.map(({ name, href, Icon, color }) => (
              <li key={name}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-white transition-transform hover:scale-105 ${color}`}
                >
                  <Icon className="h-5 w-5" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <address className="space-y-2 text-sm not-italic">
          <p className="font-bold text-white">Contact</p>
          <p><a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a></p>
          <p>
            <a href={SITE.whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
              WhatsApp: {SITE.phone}
            </a>
          </p>
          <p>{SITE.address}</p>
        </address>
        <div className="space-y-2 text-sm">
          <p className="font-bold text-white">Links</p>
          <p><a href={SITE.portalUrl} className="hover:text-white">Create account / Log in</a></p>
          <p><a href={SITE.demoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white">Request a demo</a></p>
          <p><a href={`${SITE.companyUrl}/privacy-policy`} className="hover:text-white">Privacy Policy</a></p>
          <p><a href={`${SITE.companyUrl}/terms-of-service`} className="hover:text-white">Terms of Service</a></p>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl space-y-2 border-t border-white/15 pt-6 text-xs">
        <p>{disclaimer}</p>
        <p>© {SITE.company}. All rights reserved.</p>
      </div>
    </footer>
  );
}
