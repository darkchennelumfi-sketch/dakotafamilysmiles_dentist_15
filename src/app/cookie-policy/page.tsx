import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "How Dakota Family Smiles uses cookies and local storage on this website, and how to manage them in your browser.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPage
      eyebrow="Cookie Policy"
      title="The small stuff, explained."
      intro="Cookies and local storage help a website work. This page explains what this site uses and how you can control it."
      sections={[
        {
          id: "what-cookies-are",
          title: "What cookies are",
          body: (
            <>
              <p>
                Cookies are small files a website can store in your browser. Local
                storage is a similar browser feature that keeps data on your device
                between visits. Neither is a program, and neither can read other files
                on your computer.
              </p>
            </>
          ),
        },
        {
          id: "essential",
          title: "What this site uses",
          body: (
            <>
              <p>
                This site may store an unfinished appointment request on your device so
                you do not lose your progress if you navigate away. That draft contains
                the fields you entered and remains until you submit the form or clear
                your browser data.
              </p>
              <p>
                The site does not use advertising cookies or sell data collected through
                cookies.
              </p>
            </>
          ),
        },
        {
          id: "analytics",
          title: "Analytics and preferences",
          body: (
            <>
              <p>
                This build does not include a third-party analytics or advertising
                script. If the practice adds one in future, this page should be updated
                to name it and explain how to opt out.
              </p>
            </>
          ),
        },
        {
          id: "managing",
          title: "Managing cookies",
          body: (
            <>
              <p>
                You can clear or block cookies and local storage in your browser
                settings. Blocking essential storage may affect how the appointment form
                behaves, but you can still call the practice to book.
              </p>
            </>
          ),
        },
        {
          id: "contact",
          title: "Questions",
          body: (
            <>
              <p>
                If you have a question about this policy, call {practice.name} at{" "}
                {practice.phone} or email {practice.email}.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
