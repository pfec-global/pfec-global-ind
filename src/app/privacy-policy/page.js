import { getLegalPage } from "@/lib/legalPage";
import { toMetadata } from "@/lib/seo";
import LegalPage from "@/components/LegalPage";

// The page waits for Strapi on every visit while its Strapi content is not cached (CACHED_TAGS in src/lib/strapi.js).
// This tells Next.js that waiting is expected here. Remove it when caching is switched back on.
export const instant = false;

// SEO tags come from the "seo" block of the page in Strapi; these are used for whatever Strapi does not send
const defaultMetadata = {
  title: "Privacy Policy | PFEC Global",
  description: "Why PFEC Global collects personal information, how it is used, protected, accessed and corrected.",
};

export async function generateMetadata() {
  const { seo } = await getLegalPage("privacy-policy");
  return toMetadata(seo, defaultMetadata);
}

// The text comes from Strapi (GET /api/privacy-policy); the built-in text below is shown when Strapi sends none
export default async function PrivacyPolicyPage() {
  const { content, updatedAt } = await getLegalPage("privacy-policy");

  return (
    <LegalPage title="Privacy Policy" markdown={content} updatedAt={updatedAt}>
      <p>
        This policy highlights why PFEC Global collects and stores personal information, how it is collected and used,
        ways of disclosing information, protection and security; and finally, how submitted information can be
        corrected and/ or accessed.
      </p>

      <h2>Types of Personal Information</h2>
      <p>
        PFEC Global may gather personal information from you in its standard flow of work, which might sometimes be
        sensitive in nature. The following are some of the examples: Personal details (including but not restricted to)
        name, email &amp; postal addresses, date of birth, residency status, contact information, educational
        qualifications, tax file numbers, passport details, employment history, information necessary for application
        and submission of visa (includes medical and financial information), professional/ occupational memberships of
        users who:
      </p>
      <ul>
        <li>Are prospective future students interested in studying in Australia</li>
        <li>Employ our migration services or visa services to work or study in Australia</li>
        <li>Show interest in working for us as consultants/ migration agents</li>
        <li>
          Register with us to participate in any event sponsored, organized or arranged by PFEC Global, whether solely
          or as a co-sponsor.
        </li>
      </ul>

      <h2>Methods of Collection</h2>
      <p>
        All methods used by PFEC Global to collect information are fair and legally sound. We will only seek out your
        personal information from you or your authorised representative/ from a third party we have authorized to
        provide services. For this, you may connect with us through social media.
      </p>
      <p>
        PFEC Global does not store any sensitive information that is not crucial in its dealings, or without the
        consent of its users. You will need to verify yourself if you want us to work with you—false identities or
        information are not acceptable.
      </p>

      <h2>Usage and Disclosures</h2>
      <p>
        When we need your information, we will disclose specifically where or in which process it will be necessary.
        Your information will only be disclosed secondarily with your consent, if you guide us to use it, or if
        Australian law requires it.
      </p>
      <p>
        We may even use your information for direct marketing—but you will have the alternative of choosing not to be
        a part of any such future endeavours. Information might be sent to overseas organizations in relation to visa
        applications or migration service-related processes.
      </p>

      <h2>Protection and Security</h2>
      <ol>
        <li>The steps we take to protect and secure your personal information</li>
        <li>How individuals can access and correct the personal information they submit</li>
      </ol>

      <h3>1. The steps we take to protect and keep secure the personal information we hold</h3>
      <p>
        We take reasonable steps to protect the Personal Information we hold against interference, loss, unauthorised
        access, usage, modification or disclosure, and other misuses.
      </p>
      <p>The steps we take include:</p>
      <ul>
        <li>Maintenance of computer technology</li>
        <li>
          People and process-based security measures like firewalls, network security configurations, use of passwords
          and other appropriate measures where information is held in electronic form
        </li>
        <li>
          Regular updates to security systems and configurations to protect our systems from malicious activities
        </li>
        <li>
          Restriction of access to data to only those staff members that need access to carry out our business
          activities
        </li>
        <li>
          Training and ensuring that all our employees are required, as a condition of employment, to treat Personal
          Information held by us as confidential
        </li>
      </ul>
      <p>
        However, you should be aware that if you submit information to us electronically then be aware the internet is
        not a secure environment.
      </p>
      <p>
        We take reasonable steps to provide a secure channel for receiving information but cannot absolutely protect
        Personal Information before it reaches us.
      </p>
      <p>
        When the Personal Information that we collect is no longer required, we will destroy, delete it securely, or
        ensure that the information is de-identified in accordance with our information destruction and
        de-identification policy, unless we are required by law to retain a copy of the Personal Information or the
        information is contained in a Commonwealth record.
      </p>

      <h3>2. How individuals can access and correct their Personal Information held by us</h3>
      <p>
        You have the right to seek access to any of your Personal Information held by us unless there is a valid reason
        under the Privacy Act for us to withhold the information.
      </p>
      <p>Valid reasons could be:</p>
      <ul>
        <li>
          We have reason to suspect that unlawful activity or misconduct of a serious nature, engaging in and giving
          access be likely to prejudice the taking of appropriate action concerning the matter or
        </li>
        <li>
          Giving access would reveal evaluative information generated within us in connection with a commercially
          sensitive process.
        </li>
      </ul>
      <p>
        If your personal details change or you believe the information we hold about you is incorrect, incomplete or
        out-of-date, please contact us so that we can correct our records. We shall make sure to respond to you within
        a reasonable time.
      </p>
      <p>
        If you are still not satisfied with the way your complaint is handled by us, you are entitled to have your
        complaint reviewed under the Privacy Act.
      </p>

      <h2>Updates to this Policy</h2>
      <p>
        We reserve the right to amend this Policy from time to time. Any revisions to the Policy will be updated on
        this website post changes.
      </p>

      <h2>Further Information</h2>
      <p>
        If you would like to know more information on privacy, you can contact us at{" "}
        <a href="mailto:info@pfecglobal.com.au">info@pfecglobal.com.au</a>.
      </p>

      <h2>Website usage and other information collected on this website</h2>
      <p>
        By accessing and using this website (or other websites owned and operated by PFEC Global, you accept and agree
        to PFEC Global’s Privacy Policy without limitation or qualification. Without your prior consent, we will not
        disclose your Personal Information collected about you on this website to any other party. Also, we do not
        sell, rent or trade your Personal Information to any other third party except as required by law or permitted
        under the Privacy Act. PFEC Global’s Privacy Policy applies solely to information collected by us and may
        differ from the policies of other companies’ or organisations’ websites that you link to from this website.
      </p>

      <h2>Google Analytics</h2>
      <p>
        We use Google Analytics to measure and analyse the internet usage to ensure that the site meets PFEC Global’s
        business objectives with advertisers and users.
      </p>
      <p>
        Individual privacy is fully protected unless we are trying to gain insights on how to make the site more useful
        for advertisers as well as our users.
      </p>
      <p>Data collected from this analysis include:</p>
      <ul>
        <li>The number of page views (or page impressions) that occur on our sites.</li>
        <li>The number of unique visitors.</li>
        <li>How long the unique visitors (on average) spend on our websites.</li>
        <li>Common entry and exit points to our sites.</li>
        <li>Files downloaded from the site; and</li>
        <li>Forms filled in on the site.</li>
      </ul>

      <h2>Cookies</h2>
      <p>
        PFEC Global’s websites use cookies to improve the user’s web browsing experience (e.g. language preference or
        selected locality).
      </p>
      <p>
        If you wish to disable the cookies on this website you will need to follow the steps required for your
        preferred browser (e.g. In Internet Explorer 10 and 11 this can be found in the Privacy tab under Internet
        Options).
      </p>
      <p>
        We currently advertise with Third-party vendors, including Google by displaying ads on the sites. These
        third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to our website.
      </p>
      <p>
        Some of the information gathered are age, gender, interests etc. and might be used for marketing purposes.
      </p>
      <p>
        Users may opt-out of Google’s use of cookies by visiting the Google advertising opt-out page a link to{" "}
        <a href="http://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
          http://www.google.com/settings/ads
        </a>
      </p>
    </LegalPage>
  );
}
