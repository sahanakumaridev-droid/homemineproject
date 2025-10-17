export default function TermsPage() {
  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="container-custom max-w-4xl">
        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-6">
            Terms of Service
          </h1>
          
          <div className="prose prose-neutral max-w-none">
            <p className="text-neutral-600 mb-4">
              Last updated: {new Date().toLocaleDateString()}
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              Acceptance of Terms
            </h2>
            <p className="text-neutral-700 mb-4">
              By accessing and using CJ Real Estate's services, you accept and agree to be bound 
              by the terms and provision of this agreement.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              Use of Services
            </h2>
            <p className="text-neutral-700 mb-4">
              Our services are provided for lawful purposes only. You agree not to use our services 
              for any illegal or unauthorized purpose.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              Intellectual Property
            </h2>
            <p className="text-neutral-700 mb-4">
              All content on this website, including text, graphics, logos, and images, is the 
              property of CJ Real Estate and protected by copyright laws.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              Limitation of Liability
            </h2>
            <p className="text-neutral-700 mb-4">
              CJ Real Estate shall not be liable for any indirect, incidental, special, consequential, 
              or punitive damages resulting from your use of our services.
            </p>

            <h2 className="text-2xl font-bold text-neutral-900 mt-8 mb-4">
              Contact Information
            </h2>
            <p className="text-neutral-700">
              For questions about these Terms of Service, please contact us at{' '}
              <a href="mailto:legal@cjrealestate.com" className="text-primary-600 hover:underline">
                legal@cjrealestate.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
