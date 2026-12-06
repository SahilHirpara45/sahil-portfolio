import type { Metadata } from "next";
import { site } from "@/lib/site.config";
import { ContactForm } from "@/components/contact/contact-form";
import { CopyButton } from "@/components/ui/copy-button";
import { StatusDot } from "@/components/ui/primitives";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Sahil Hirpara about Full Stack, MERN or AI Engineer roles. Email, LinkedIn or the form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="section pt-14 md:pt-20">
      <div className="container-site grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div className="min-w-0">
          <p className="eyebrow mb-3">Contact</p>
          <h1 className="h1">
            Let&apos;s <span className="serif-accent">talk</span>.
          </h1>
          <p className="mt-5 text-lg text-muted">{site.contactBand}</p>
          <div className="mt-5">
            <StatusDot label="Open to new roles" />
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-3">
            <li className="card flex min-w-0 items-center justify-between gap-4 p-4">
              <a href={`mailto:${site.email}`} className="flex min-w-0 items-center gap-3 hover:text-accent">
                <MailIcon size={18} className="shrink-0 text-accent" />
                <span className="truncate">{site.email}</span>
              </a>
              <CopyButton value={site.email} label="Copy" size="sm" />
            </li>
            <li className="card flex min-w-0 items-center justify-between gap-4 p-4">
              <a href={`tel:${site.phoneHref}`} className="flex items-center gap-3 hover:text-accent">
                <PhoneIcon size={18} className="shrink-0 text-accent" />
                {site.phone}
              </a>
              <CopyButton value={site.phone} label="Copy" size="sm" />
            </li>
            <li className="card p-4">
              <a href={site.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent">
                <LinkedInIcon size={18} className="shrink-0 text-accent" />
                LinkedIn
              </a>
            </li>
            <li className="card p-4">
              <a href={site.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-accent">
                <GitHubIcon size={18} className="shrink-0 text-accent" />
                github.com/{site.githubHandle}
              </a>
            </li>
            <li className="card p-4">
              <a href={site.resumePath} download={site.resumeFileName} className="flex items-center gap-3 hover:text-accent">
                <DownloadIcon size={18} className="shrink-0 text-accent" />
                Download resume (PDF)
              </a>
            </li>
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm text-muted">
            <MapPinIcon size={15} className="text-accent" /> {site.locationLine}
          </p>
        </div>
        <div className="min-w-0">
          <ContactForm email={site.email} />
        </div>
      </div>
    </section>
  );
}
