import { CONTACT_MAIL_HREF } from '@/lib/contact';

export default function TermsPage() {
  return (
    <div className="-mt-[120px] min-h-screen bg-neutral-50 py-12">
      <div className="container-custom max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-6">
            Terms of Service
          </h1>
          
          <div className="prose prose-neutral max-w-none text-neutral-700">
            <p className="text-neutral-600 mb-6">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              1. Acceptance of Terms
            </h2>
            <p className="mb-4">
              By accessing, browsing, or using the HomeMine website and services ("Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use our website or services.
            </p>
            <p className="mb-4">
              These Terms apply to all visitors, users, and others who access the website.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              2. Description of Services
            </h2>
            <p className="mb-4">
              HomeMine provides real estate-related information, property listings, market insights, and communication services intended to connect users with real estate opportunities and professionals.
            </p>
            <p className="mb-4">
              HomeMine does not guarantee the availability, accuracy, or completeness of any property listings or information displayed on the website.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              3. Eligibility
            </h2>
            <p className="mb-4">
              You must be at least 18 years of age to use this website. By using HomeMine, you represent and warrant that you meet this requirement.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              4. Permitted Use
            </h2>
            <p className="mb-4">
              You agree to use HomeMine's services only for lawful purposes and in accordance with these Terms. You agree not to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Use the website for any illegal, fraudulent, or unauthorized purpose</li>
              <li>Attempt to gain unauthorized access to systems or data</li>
              <li>Interfere with or disrupt website functionality or security</li>
              <li>Use automated systems (bots, scrapers) without written permission</li>
              <li>Misrepresent your identity or provide false information</li>
            </ul>
            <p className="mb-4">
              HomeMine reserves the right to suspend or terminate access for violations of these Terms.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              5. Intellectual Property Rights
            </h2>
            <p className="mb-4">
              All content on this website, including but not limited to text, graphics, logos, images, layout, and design, is the exclusive property of HomeMine or its licensors and is protected by U.S. copyright, trademark, and intellectual property laws.
            </p>
            <p className="mb-4">
              You may not reproduce, distribute, modify, or exploit any content without prior written consent from HomeMine.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              6. User Submissions
            </h2>
            <p className="mb-4">
              Any information you submit through forms, email, or other communications must be accurate and truthful. By submitting information, you grant HomeMine the right to use such information in accordance with our Privacy Policy.
            </p>
            <p className="mb-4">
              You are solely responsible for the content you submit.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              7. Third-Party Links
            </h2>
            <p className="mb-4">
              The HomeMine website may contain links to third-party websites. These links are provided for convenience only. HomeMine does not control or endorse third-party websites and is not responsible for their content, services, or privacy practices.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              8. Disclaimer of Warranties
            </h2>
            <p className="mb-4">
              HomeMine's website and services are provided on an "as is" and "as available" basis.
            </p>
            <p className="mb-4">
              We make no warranties, express or implied, including but not limited to warranties of accuracy, reliability, merchantability, fitness for a particular purpose, or non-infringement.
            </p>
            <p className="mb-4">
              HomeMine does not guarantee uninterrupted or error-free operation of the website.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              9. Limitation of Liability
            </h2>
            <p className="mb-4">
              To the fullest extent permitted by law, HomeMine shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or use, arising out of or related to:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Your use or inability to use the website or services</li>
              <li>Errors or omissions in content</li>
              <li>Unauthorized access to or use of data</li>
            </ul>
            <p className="mb-4">
              In no event shall HomeMine's total liability exceed the amount, if any, paid by you to HomeMine for use of the services.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              10. Indemnification
            </h2>
            <p className="mb-4">
              You agree to indemnify, defend, and hold harmless HomeMine and its affiliates, officers, agents, and partners from any claims, damages, losses, or expenses arising from:
            </p>
            <ul className="list-disc pl-6 mb-4">
              <li>Your use of the website</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any applicable law or third-party rights</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              11. Termination
            </h2>
            <p className="mb-4">
              HomeMine reserves the right to terminate or suspend access to the website or services at any time, without notice, for conduct that violates these Terms or is otherwise harmful to HomeMine or users.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              12. Governing Law and Dispute Resolution
            </h2>
            <p className="mb-4">
              These Terms are governed by and construed in accordance with the laws of the United States and the applicable state jurisdiction, without regard to conflict-of-law principles.
            </p>
            <p className="mb-4">
              Any disputes arising from these Terms or the use of the website shall be resolved through binding arbitration or a court of competent jurisdiction, as permitted by law.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              13. Changes to These Terms
            </h2>
            <p className="mb-4">
              HomeMine may update these Terms of Service at any time. Any changes will be effective upon posting to this page. Continued use of the website constitutes acceptance of the revised Terms.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              14. Contact Information
            </h2>
            <p className="mb-4">
              If you have any questions about these Terms of Service, please contact:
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
