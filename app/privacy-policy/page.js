export const metadata = {
  title: "Privacy Policy — Audiophile",
  description:
    "Read Audiophile's Privacy Policy to learn how we handle information, cookies, analytics, and third-party advertising services.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const sections = [
  {
    title: "Information We Collect",
    body: [
      "Audiophile is designed to let you discover and listen to radio stations with minimal friction. We do not require you to create an account to use the core listening experience.",
      "We may collect limited technical information automatically, such as browser type, device information, approximate location (such as country/region), IP address, pages visited, and usage data. This information helps us operate, secure, and improve the service.",
    ],
  },
  {
    title: "How We Use Information",
    body: [
      "We use information to provide and maintain the service, improve performance and user experience, understand how the site is used, monitor for abuse or technical issues, and support advertising and measurement where applicable.",
    ],
  },
  {
    title: "Cookies and Similar Technologies",
    body: [
      "Audiophile and our third-party partners may use cookies or similar technologies to store preferences, measure performance, and deliver or measure ads. You can control cookies through your browser settings. Disabling cookies may affect some site functionality.",
    ],
  },
  {
    title: "Analytics",
    body: [
      "We may use analytics tools to understand traffic and usage patterns. These tools may collect information such as pages visited, time spent on the site, and device/browser details to help us improve Audiophile.",
    ],
  },
  {
    title: "Third-Party Links and Streams",
    body: [
      "Audiophile lists radio stations and streams provided by third parties. When you play a station, your device connects to the station's stream URL, which may be operated by an external provider with its own privacy practices. We are not responsible for the privacy policies of third-party websites or streams.",
    ],
  },
  {
    title: "Data Security",
    body: [
      "We take reasonable steps to protect information, but no method of transmission or storage over the internet is completely secure. Please use the service with this in mind.",
    ],
  },
  {
    title: "Children's Privacy",
    body: [
      "Audiophile is not directed to children under 13, and we do not knowingly collect personal information from children. If you believe a child has provided personal information, please contact us so we can take appropriate action.",
    ],
  },
  {
    title: "Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.",
    ],
  },
  {
    title: "Contact",
    body: [
      "If you have questions about this Privacy Policy, you can contact us through the contact channel listed on our website.",
    ],
  },
];

 /*
 {
    title: "Third-Party Advertising (Google AdSense)",
    body: [
      "We may display ads served by third-party advertising partners, including Google AdSense. Google and its partners may use cookies (including the DoubleClick cookie) to serve ads based on your visits to this and other websites.",
      "Users may opt out of personalized advertising by visiting Google Ads Settings. You can also learn more about how Google uses data from partner sites at Google's advertising and privacy resources.",
    ],
  },
  */

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 border-b border-[var(--border-subtle)] pb-8">
        <p className="text-xs font-bold uppercase tracking-[1.6px] text-[var(--muted)]">
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">
          This Privacy Policy explains how Audiophile collects, uses, and protects
          information when you use our website and radio streaming service.
        </p>
        <p className="mt-4 text-xs font-medium uppercase tracking-[1.2px] text-[var(--muted)]">
          Effective date: December 25, 2026
        </p>
      </header>

      <div className="space-y-8">
        {sections.map((section) => (
          <section
            key={section.title}
            aria-labelledby={section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--background)] p-6"
          >
            <h2
              id={section.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
              className="text-lg font-bold tracking-tight text-[var(--foreground)]"
            >
              {section.title}
            </h2>
            <div className="mt-3 space-y-3">
              {section.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-7 text-[var(--muted)]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
