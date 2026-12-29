


function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-[#F4F4FC] px-6 py-16">

      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-white shadow-lg">

        {/* Header */}
        <div className="bg-gradient-to-r from-[#0B1933] via-[#10264B] to-[#18345F] px-8 py-12 md:px-12">

          <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-[#FFC51B]">
            Graphic Era (Deemed to be University)
          </p>

          <h1 className="text-4xl font-bold text-white md:text-5xl">
            Privacy <span className="text-[#FFC51B]">Policy</span>
          </h1>

          <div className="mt-5 h-1 w-20 rounded-full bg-[#FFC51B]"></div>

          <p className="mt-5 text-sm text-gray-300">
            Last updated: December 2026
          </p>

        </div>

        {/* Policy Content */}
        <div className="px-8 py-12 md:px-12">

          <p className="mb-10 border-l-4 border-[#FFC51B] bg-[#F4F4FC] p-5 leading-7 text-gray-600">
            Your privacy matters to us. This policy explains how information
            submitted through this website is collected, used and protected.
          </p>

          <div className="space-y-9 text-justify leading-7 text-gray-600">

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#10264B]">
                <span className="mr-2 text-[#D6A900]">01.</span>
                Introduction
              </h2>
              <p>
                This Privacy Policy explains how information submitted through
                this website is collected, used and protected. By using this
                website, you acknowledge the practices described in this policy.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#10264B]">
                <span className="mr-2 text-[#D6A900]">02.</span>
                Information We Collect
              </h2>
              <p>
                When you submit an enquiry or application-related form, you may
                be asked to provide information such as your name, email address,
                mobile number, state and programme of interest.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#10264B]">
                <span className="mr-2 text-[#D6A900]">03.</span>
                How We Use Your Information
              </h2>
              <p>
                The information submitted may be used to respond to enquiries,
                provide information about programmes and admissions, communicate
                updates, and assist with admission-related queries.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#10264B]">
                <span className="mr-2 text-[#D6A900]">04.</span>
                Information Sharing
              </h2>
              <p>
                Personal information may be shared with authorised university
                representatives or service providers where necessary to respond
                to your enquiry or provide the requested services. Information
                will not be sold to third parties.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#10264B]">
                <span className="mr-2 text-[#D6A900]">05.</span>
                Data Security
              </h2>
              <p>
                Reasonable measures are taken to protect submitted information
                against unauthorised access, alteration, disclosure or misuse.
                However, no method of online transmission or electronic storage
                can be guaranteed to be completely secure.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#10264B]">
                <span className="mr-2 text-[#D6A900]">06.</span>
                Cookies
              </h2>
              <p>
                This website may use cookies or similar technologies to improve
                website functionality and understand visitor interactions.
                You can manage cookie preferences through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#10264B]">
                <span className="mr-2 text-[#D6A900]">07.</span>
                Your Rights
              </h2>
              <p>
                You may request access to, correction of, or deletion of your
                personal information, subject to applicable laws and legitimate
                record-keeping requirements.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#10264B]">
                <span className="mr-2 text-[#D6A900]">08.</span>
                Updates to This Policy
              </h2>
              <p>
                This Privacy Policy may be updated from time to time. Any
                changes will be reflected on this page along with the revised
                update date.
              </p>
            </section>

            <section>
              <h2 className="mb-3 text-xl font-bold text-[#10264B]">
                <span className="mr-2 text-[#D6A900]">09.</span>
                Contact Information
              </h2>
              <p>
                For questions or requests relating to this Privacy Policy,
                please contact the university through its official website.
              </p>
            </section>

          </div>

          {/* Back Button */}
          <div className="mt-12 border-t border-gray-200 pt-8">
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-[#10264B] px-7 py-3 font-semibold text-white transition duration-300 hover:bg-[#18345F]"
            >
              <span>←</span> Back to Home
            </a>
          </div>

        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;

