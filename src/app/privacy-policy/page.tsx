import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { practice } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Dakota Family Smiles handles information submitted through this website, including appointment requests and patient messages.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title="Your information, handled with care."
      intro="This notice explains what this website collects, why it is collected, and how to ask questions about it. It covers the website, not the clinical privacy practices of the dental practice."
      sections={[
        {
          id: "who-we-are",
          title: "Who we are",
          body: (
            <>
              <p>
                This website belongs to {practice.name}, a dental practice located at{" "}
                {practice.address.full}. You can reach the practice by phone at{" "}
                {practice.phone} or by email at {practice.email}.
              </p>
            </>
          ),
        },
        {
          id: "information-you-give-us",
          title: "Information you give us",
          body: (
            <>
              <p>
                The appointment request and patient message forms ask for your name,
                email address, phone number, whether you are a new or returning patient,
                the service you are interested in, a preferred day and time, and any
                message you choose to include.
              </p>
              <p>
                Please do not use these forms to share medical history, insurance
                identifiers, or other sensitive information. The practice will collect
                what it needs through its own process.
              </p>
            </>
          ),
        },
        {
          id: "how-it-is-used",
          title: "How the information is used",
          body: (
            <>
              <p>
                Information submitted through the website is used to respond to your
                request and to help arrange your care. The practice does not sell
                website submissions.
              </p>
              <p>
                A request sent through this site is not a confirmed appointment. The
                practice will contact you using the details you provide to agree on a
                time.
              </p>
            </>
          ),
        },
        {
          id: "cookies",
          title: "Cookies and analytics",
          body: (
            <>
              <p>
                This site uses only the cookies and local storage needed to operate
                correctly — for example, to remember an unfinished appointment draft on
                your own device. The draft stays in your browser until you submit the
                form or clear your browser data.
              </p>
              <p>
                This site does not use advertising cookies. Read the{" "}
                <a href="/cookie-policy">Cookie Policy</a> for more detail.
              </p>
            </>
          ),
        },
        {
          id: "third-party-links",
          title: "Third-party links",
          body: (
            <>
              <p>
                The site links to Google Maps, Facebook and Instagram. Those services
                have their own privacy practices, and this notice does not cover them.
                Follow their policies if you choose to use those links.
              </p>
            </>
          ),
        },
        {
          id: "your-choices",
          title: "Your choices",
          body: (
            <>
              <p>
                You can contact the practice to ask what website information it holds
                about you, or to ask for a correction. Call {practice.phone} and explain
                what you need.
              </p>
              <p>
                You can clear an unfinished appointment draft at any time by clearing
                your browser&apos;s site data.
              </p>
            </>
          ),
        },
      ]}
    />
  );
}
