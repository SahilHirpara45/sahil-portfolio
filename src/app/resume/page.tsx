import type { Metadata } from "next";
import { site } from "@/lib/site.config";
import { ButtonLink } from "@/components/ui/button";
import { CopyButton } from "@/components/ui/copy-button";
import { DownloadIcon, LinkedInIcon, MailIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Sahil Hirpara, Full Stack AI Engineer. View it online or download the PDF.",
  alternates: { canonical: "/resume" },
};

export default function ResumePage() {
  return (
    <section className="section pt-14 md:pt-20">
      <div className="container-site">
        <div className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Resume</p>
            <h1 className="h1">One page, ATS friendly</h1>
            <p className="mt-4 text-lg text-muted">
              {site.jobTitle} · {site.yearsLine} · {site.locality}, India
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={site.resumePath}
              download={site.resumeFileName}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-[15px] font-medium text-accent-fg hover:brightness-110"
            >
              <DownloadIcon size={15} /> Download PDF
            </a>
            <CopyButton value={site.email} label="Copy email" copiedLabel="Email copied" />
            <ButtonLink href={site.linkedinUrl} variant="secondary">
              <LinkedInIcon size={15} /> LinkedIn
            </ButtonLink>
          </div>
        </div>

        <div className="card overflow-hidden p-2">
          <object
            data={`${site.resumePath}#view=FitH`}
            type="application/pdf"
            aria-label={`${site.name} resume PDF`}
            className="hidden h-[min(1100px,85vh)] w-full rounded-lg bg-white md:block"
          >
            <ResumeFallback />
          </object>
          <div className="md:hidden">
            <ResumeFallback />
          </div>
        </div>
      </div>
    </section>
  );
}

function ResumeFallback() {
  return (
    <div className="flex flex-col items-center gap-4 px-6 py-14 text-center">
      <p className="text-muted">The PDF preview is not available on this device.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <a
          href={site.resumePath}
          download={site.resumeFileName}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-accent px-4 text-[15px] font-medium text-accent-fg"
        >
          <DownloadIcon size={15} /> Download PDF
        </a>
        <a
          href={site.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-[15px] font-medium"
        >
          Open in a new tab
        </a>
        <a
          href={`mailto:${site.email}`}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-4 text-[15px] font-medium"
        >
          <MailIcon size={15} /> Email me
        </a>
      </div>
    </div>
  );
}
