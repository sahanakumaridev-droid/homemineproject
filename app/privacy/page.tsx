export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="container-custom max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-6">
            Privacy Policy
          </h1>
          
          <div className="prose prose-neutral max-w-none">
            <p className="text-neutral-600 mb-4">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              Information We Collect
            </h2>
            <p className="text-neutral-700 mb-4">
              We collect information you provide directly to us, including your name, email address, 
              phone number, and property preferences when you fill out our lead form.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              How We Use Your Information
            </h2>
            <p className="text-neutral-700 mb-4">
              We use the information we collect to:
            </p>
            <ul className="list-disc pl-6 text-neutral-700 mb-4">
              <li>Provide you with real estate services</li>
              <li>Communicate with you about properties and services</li>
              <li>Improve our services and customer experience</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              Information Sharing
            </h2>
            <p className="text-neutral-700 mb-4">
              We do not sell or rent your personal information to third parties. We may share your 
              information with service providers who assist us in operating our business.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              Contact Us
            </h2>
            <p className="text-neutral-700">
              If you have any questions about this Privacy Policy, please contact us at{' '}
              <a href="mailto:privacy@cjrealestate.com" className="text-primary-600 hover:underline">
                privacy@cjrealestate.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
