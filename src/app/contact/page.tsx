import { JsonLd } from "@/components/ui/json-ld";
import { PageTitle } from "@/components/ui/page-title";
import {
  contactPageJsonLd,
  createPageMetadata,
  organizationJsonLd,
} from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Treehouse Technology for a Project Estimate",
  description:
    "Contact Treehouse Technology about mobile, web, and full-stack development work.",
  canonicalPath: "/contact",
});

export default function Page() {
  return (
    <section className="space-y-6">
      <JsonLd
        data={[
          organizationJsonLd(),
          contactPageJsonLd({
            description:
              "Contact Treehouse Technology about mobile, web, and full-stack development work.",
          }),
        ]}
      />

      <PageTitle title="Contact Treehouse Technology" />
      <p className="max-w-2xl text-neutral-700 dark:text-neutral-300">
        Tell us what you are building, what stage you are at, and where you
        need help. Typical conversations include MVP scoping, technical audits,
        product delivery, and short-term engineering support.
      </p>
      <a
        href="https://calendly.com/justin-treehousetechnology/30min"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center rounded-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
      >
        Book a call
      </a>
    </section>
  );
}
