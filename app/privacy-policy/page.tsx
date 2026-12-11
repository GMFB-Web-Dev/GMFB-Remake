import type { Metadata } from "next";
import { pageMetadata } from "../lib/site";
import { tagManagerId } from "../lib/tracking-config";
import Link from "next/link";

export const metadata: Metadata = pageMetadata({ path: "/privacy-policy",
  title: "Privacy Policy | GMFB",
  description: "How GMFB collects, uses and protects personal information, including website enquiries and career applications, and how to contact us about your privacy.",
});

export default function PrivacyPolicyPage() {
  return (
    <main className="inner-page article-page privacy-page">
      <article className="article-content">
        <Link className="article-back" href="/">Back to home</Link>
        <h1>Privacy <span>policy.</span></h1>
        <p className="privacy-updated">Last updated: <time dateTime="2026-12-11">11 December 2026</time></p>
        <p>GMFB Ltd (Great Marketing for Businesses, “GMFB”, “we”, “us” or “our”) respects your privacy. This policy explains how we handle personal information when you visit gmfb.co.nz, contact us about our services, work with us or apply for a role.</p>
        <div className="article-body privacy-policy__body">
          <h2>Who we are</h2>
          <p>GMFB is based in Auckland, New Zealand. We provide websites, digital marketing, lead generation, sales systems, tendering support, and consulting and strategy services. We handle personal information in accordance with New Zealand’s Privacy Act 2020.</p>

          <h2>Information we collect</h2>
          <p>Personal information is information about an identifiable individual. We collect information relevant to your enquiry, our work together or your application, including:</p>
          <ul>
            <li>Your name, email address, phone number and, where provided, business name.</li>
            <li>The messages, project details and other information you choose to send us.</li>
            <li>For career applications, your CV or resume, qualifications, employment history and any additional notes you provide.</li>
            <li>Correspondence and project information needed to respond to you or provide our services.</li>
          </ul>
          <p>We usually collect this information directly from you through our website forms, email, phone calls or business communications. Please only share information about other people when you are authorised to do so. If we collect personal information about you from another source, we will take reasonable steps to notify you where required by New Zealand privacy law.</p>
          <p>You can choose not to provide personal information. However, without the required contact details, enquiry information or application documents, we may be unable to respond, provide the requested service or assess your application.</p>

          <h2>How we use your information</h2>
          <ul>
            <li>Responding to enquiries, discussing your requirements and preparing proposals or quotes.</li>
            <li>Delivering our services and communicating about agreed work.</li>
            <li>Assessing career applications and contacting applicants about recruitment.</li>
            <li>Operating, maintaining and protecting our website and communications.</li>
            <li>Meeting legal obligations and handling requests, complaints or disputes.</li>
          </ul>
          <p>Submitting an enquiry or job application does not subscribe you to a marketing mailing list. If you choose to receive marketing communications from us, you can ask us to stop or use the unsubscribe option included in those messages.</p>

          <h2>Website information and cookies</h2>
          <p>Our hosting and security providers may process technical information such as your IP address, browser type, requested pages and the time of a request to deliver the website, diagnose problems and prevent misuse.</p>
          {tagManagerId() ? <p>We use Google Tag Manager to manage website measurement tags. Depending on the tags configured, analytics or advertising services may use cookies and similar technologies to measure visits, understand how people use our website and measure enquiries. We do not send the names, contact details, enquiry messages or CVs entered in our forms through our website measurement events. You can manage cookies through your browser settings. Google explains its data practices in its <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>. Our hosting providers may also use essential technical features for security and website delivery.</p> : <p>This website does not currently include advertising pixels or analytics cookies. Our hosting providers may use essential technical features for security and website delivery. You can manage cookies through your browser settings. We will update this policy if our use of tracking technologies changes.</p>}

          <h2>Who we share information with</h2>
          <p>Your information is available to the GMFB team members and service providers who need it for the purposes described in this policy. These may include providers of website hosting, email delivery, business communications and recruitment administration.</p>
          <p>Website enquiries and career applications are sent to our team by email using Resend. If you upload a CV, it is included as an attachment to the application email. The form does not create a public profile or publish your submission on our website.</p>
          <p>We do not sell your personal information. We may also share information with your permission, or where disclosure is required or permitted by law.</p>

          <h2>Storage, security and overseas processing</h2>
          <p>We take reasonable steps to protect personal information against loss, unauthorised access, misuse and disclosure. No internet transmission or electronic storage system can be guaranteed completely secure.</p>
          <p>Our service providers may store or process information outside New Zealand. Where a provider handles personal information for us, we take reasonable steps to ensure appropriate safeguards are in place and meet applicable New Zealand privacy requirements.</p>

          <h2>How long we keep information</h2>
          <p>We retain personal information only for as long as it is needed for the purpose it was collected, including legitimate business recordkeeping and legal obligations. Career application information is used for recruitment and related records. When information is no longer needed, we take reasonable steps to delete it or remove identifying details.</p>
          <p>You can contact us to ask about information we hold or request its deletion. We will consider your request and explain if any information needs to be retained.</p>

          <h2>Your access and correction rights</h2>
          <p>You can request access to personal information we hold about you and ask us to correct information that is inaccurate. We may need to verify your identity before responding. We will handle your request in accordance with the Privacy Act 2020, including explaining any lawful reason for withholding information or declining a correction.</p>

          <h2>Links to other websites</h2>
          <p>Our website links to client websites and social media platforms, including Facebook, Instagram and LinkedIn. When you follow a link, that organisation’s privacy policy applies. We do not control how those websites collect or use information.</p>

          <h2>Children’s information</h2>
          <p>Our website is intended for business enquiries and career applications. We do not seek to collect personal information from children. If you believe a child has provided information that we should not hold, please contact us.</p>

          <h2>Questions, requests and complaints</h2>
          <p>For privacy questions, access or correction requests, or concerns about how we have handled your information, contact GMFB:</p>
          <ul>
            <li>Email: <a href="mailto:info@gmfb.co.nz">info@gmfb.co.nz</a> (please include “Privacy” in the subject).</li>
            <li>Phone: <a href="tel:+64212492619">021 249 2619</a>.</li>
            <li>Location: Auckland, New Zealand.</li>
          </ul>
          <p>Please contact us first so we can try to resolve your concern. If it remains unresolved, you can <a href="https://www.privacy.org.nz/your-rights/making-a-complaint-to-the-privacy-commissioner/" target="_blank" rel="noopener noreferrer">contact the Office of the Privacy Commissioner</a>.</p>

          <h2>Changes to this policy</h2>
          <p>We may update this policy as our services, website or legal obligations change. The current version will be published on this page with an updated date. Where required, we will provide additional notice of significant changes.</p>
        </div>
      </article>
    </main>
  );
}
