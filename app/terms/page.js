export const metadata = {
  title: "Terms of Service — Audiophile",
  description:
    "Read Audiophile's Terms of Service for the rules and conditions that apply when using our radio streaming website.",
  alternates: {
    canonical: "/terms",
  },
};

const sections = [
  {
    title: "Acceptance of Terms",
    body: [
      "By accessing or using Audiophile, you agree to these Terms of Service. If you do not agree with these terms, please do not use the service.",
    ],
  },
  {
    title: "Use of the Service",
    body: [
      "Audiophile provides a directory and player interface for discovering and listening to publicly available radio streams. You may use the service for personal, lawful, non-commercial use unless otherwise permitted by law.",
      "You agree not to misuse the service, interfere with its operation, attempt unauthorized access, or use the service in any way that violates applicable laws or regulations.",
    ],
  },
  {
    title: "Third-Party Content and Streams",
    body: [
      "Radio station listings, metadata, logos, and audio streams are provided by third-party sources. Audiophile does not control and is not responsible for third-party content, availability, accuracy, legality, or quality.",
      "When you access a third-party stream, you may be subject to that provider's terms and privacy policies.",
    ],
  },
  {
    title: "Intellectual Property",
    body: [
      "The Audiophile name, design, and original site content are owned by Audiophile or its licensors and are protected by applicable intellectual property laws. Third-party trademarks and content remain the property of their respective owners.",
    ],
  },
  {
    title: "Advertising",
    body: [
      "The service may display advertisements, including ads provided by third-party advertising networks such as Google AdSense. Ads help support the operation of Audiophile. We are not responsible for the products or services advertised by third parties.",
    ],
  },
  {
    title: "Disclaimer of Warranties",
    body: [
      "Audiophile is provided on an \"as is\" and \"as available\" basis. We make no warranties, express or implied, regarding the availability, reliability, accuracy, or suitability of the service or any third-party streams.",
    ],
  },
  {
    title: "Limitation of Liability",
    body: [
      "To the fullest extent permitted by law, Audiophile and its operators shall not be liable for any indirect, incidental, special, consequential, or damages arising from your use of, or inability to use, the service or third-party content.",
    ],
  },
  {
    title: "Changes to the Service or Terms",
    body: [
      "We may update or modify the service and these Terms of Service at any time. Updated terms will be posted on this page with a revised effective date. Continued use of the service after changes means you accept the updated terms.",
    ],
  },
  {
    title: "Contact",
    body: [
      "If you have questions about these Terms of Service, you can contact us through the contact channel listed on our website.",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 border-b border-[var(--border-subtle)] pb-8">
        <p className="text-xs font-bold uppercase tracking-[1.6px] text-[var(--muted)]">
          Legal
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--muted)]">
          These Terms of Service govern your access to and use of Audiophile.
          Please read them carefully before using the website.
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
