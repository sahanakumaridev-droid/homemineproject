import { CONTACT_MAIL_HREF } from '@/lib/contact';

export default function PrivacyPage() {
  return (
    <div className="-mt-[120px] min-h-screen bg-neutral-50 py-12">
      <div className="container-custom max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-6">
            Privacy Policy
          </h1>
          
          <div className="prose prose-neutral max-w-none text-neutral-700">
            <p className="text-neutral-600 mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <p className="mb-4">
              HomeMine ("we," "our," or "us") is committed to respecting your right to privacy and protecting your personal information when you use our services. This Privacy Policy describes the choices available to you regarding our use of your personal information and how you can access, update, and delete that information.
            </p>

            <p className="mb-4">
              We want you to understand what information we collect, how we use it, and the safeguards we have in place to protect it. This Privacy Policy applies to information collected through this website and otherwise. Your use of this website and our services, and any disputes arising from it, are subject to this Privacy Policy as well as our Terms of Use, including provisions related to arbitration, limitation of damages, and choice of law.
            </p>

            <p className="mb-4">
              This website is a general audience site. We do not knowingly collect personal information from children under the age of 13.
            </p>

            <p className="mb-6">
              If you have questions or concerns regarding this policy, please contact{' '}
              <a href={CONTACT_MAIL_HREF} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                info@homemine.com
              </a>
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              1. Collection and Use of Personal Information
            </h2>
            <p className="mb-4">
              HomeMine collects personal information only when you voluntarily submit it in order to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Request information about properties or services</li>
              <li>Contact us</li>
              <li>Receive real estate-related communications</li>
            </ul>

            <h3 className="text-xl font-semibold text-neutral-900 mt-6 mb-3">
              Information We Collect
            </h3>
            <p className="mb-4">
              We collect only the following personal information:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>First Name</li>
              <li>Last Name</li>
              <li>Email Address</li>
              <li>Phone Number</li>
            </ul>
            <p className="mb-4">
              We do not collect mailing addresses, financial information, government-issued identification, or sensitive personal data.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              2. How We Use Your Information
            </h2>
            <p className="mb-4">
              We use the personal information you provide to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Respond to inquiries and customer service requests</li>
              <li>Provide real estate services and property-related information</li>
              <li>Communicate with you about listings, services, and updates</li>
              <li>Improve our website and marketing efforts</li>
              <li>Conduct internal research and analytics</li>
              <li>Comply with legal and regulatory obligations</li>
            </ul>
            <p className="mb-4">
              Your personal information is not sold or rented to third parties for promotional or marketing purposes.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              3. Consent to Communication
            </h2>
            <p className="mb-4">
              By submitting your information through this website, you agree that HomeMine may contact you using email.
            </p>
            <p className="mb-4">
              This consent applies even if your phone number is listed on a corporate, state, or National Do Not Call Registry. You represent that you have the authority to provide this consent.
            </p>

            <h3 className="text-xl font-semibold text-neutral-900 mt-6 mb-3">
              Opt-Out Options
            </h3>
            <p className="mb-4">
              Emails: Use the unsubscribe link included in the email
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              4. Information Sharing
            </h2>
            <p className="mb-4">
              HomeMine does not sell, rent, or trade your personal information.
            </p>
            <p className="mb-4">
              We may share your information only with trusted service providers and subcontractors who assist us in operating our business (such as website hosting, CRM systems, or communication platforms). These providers are authorized to use your information solely as necessary to perform services on our behalf.
            </p>
            <p className="mb-4">
              We may also disclose personal information:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>When required by law or legal process</li>
              <li>To protect our rights, property, or safety, or that of others</li>
              <li>To investigate fraud or respond to government requests</li>
              <li>With your prior explicit consent</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              5. Cookies and Tracking Technologies
            </h2>
            <p className="mb-4">
              We may use cookies or similar technologies to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Maintain website functionality</li>
              <li>Track general usage and performance metrics</li>
            </ul>
            <p className="mb-4">
              These technologies do not collect personally identifiable information beyond what you voluntarily provide.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              6. Data Security
            </h2>
            <p className="mb-4">
              The security of your personal information is important to us. We follow generally accepted industry standards to protect personal information during transmission and storage. However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee absolute security.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              7. Your Privacy Rights (Including California Residents)
            </h2>
            <p className="mb-4">
              In accordance with applicable U.S. privacy laws, including the California Consumer Privacy Act (CCPA), users may have the right to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Access the personal information we hold about them</li>
              <li>Request correction or deletion of personal information</li>
              <li>Withdraw consent to processing</li>
              <li>Object to certain data uses</li>
            </ul>
            <p className="mb-4">
              Requests may be submitted free of charge and will be addressed within a reasonable timeframe.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              8. Links to Other Websites
            </h2>
            <p className="mb-4">
              Our website may contain links to third-party websites. HomeMine is not responsible for the privacy practices of those websites. We encourage you to review the privacy policies of any third-party sites you visit.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              9. Visitors From Outside the United States
            </h2>
            <p className="mb-4">
              This Privacy Policy is intended to cover information collected from residents of the United States. If you access this website from outside the U.S., your information may be transferred to, stored, and processed in the United States, where data protection laws may differ.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              10. No Rights of Third Parties
            </h2>
            <p className="mb-4">
              This Privacy Policy does not create rights enforceable by third parties or require disclosure of any personal information relating to users of this website.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              11. Changes to This Privacy Policy
            </h2>
            <p className="mb-4">
              We may update this Privacy Policy from time to time to reflect changes in our practices or legal requirements. Any material changes will be posted on this page with an updated effective date.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              Contact Us
            </h2>
            <p className="mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact:
            </p>
            <p className="mb-4">
              <strong>HomeMine</strong><br />
              Email:{' '}
              <a href={CONTACT_MAIL_HREF} target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">
                info@homemine.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
