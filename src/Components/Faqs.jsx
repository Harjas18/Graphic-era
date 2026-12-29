

import { useState } from "react";

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Is Graphic Era (Deemed to be University) recognised?",
      answer: (
        <>
          Yes. The university is approved by UGC and has Regularized Status
          from the Ministry of Education, Government of India. It is NAAC A+
          accredited (2022), AICTE approved, and ranked #48 among universities
          in NIRF 2025.
        </>
      ),
    },
    {
      question: "Which programmes can I apply for?",
      answer: (
        <>
          140+ programmes across 21 departments: undergraduate, postgraduate,
          diploma, certificate and executive. See the full list in the{" "}
          <a
            href="#programmes"
            className="font-semibold text-blue-600 hover:underline"
          >
            Programmes
          </a>{" "}
          section.
        </>
      ),
    },
    {
      question: "How do I apply for 2027–28?",
      answer: (
        <>
          Fill the{" "}
          <a
            href="#apply"
            className="font-semibold text-blue-600 hover:underline"
          >
            enquiry form
          </a>{" "}
          and a counsellor will guide you. Enrolment takes 6 simple steps:
          choose your programme, start the application, upload documents,
          review, pay the application fee and confirm your seat. See{" "}
          <a
            href="#admissions"
            className="font-semibold text-blue-600 hover:underline"
          >
            Admissions
          </a>.
        </>
      ),
    },
    {
      question: "What is the application fee?",
      answer:
        "₹1,500 for all courses, paid online by UPI, card or net banking.",
    },
    {
      question: "What is GECET?",
      answer:
        "The Graphic Era Common Entrance Test is an all-India scholarship test by the Graphic Era Group of Institutions. Depending on your score, you can get up to a 100% tuition fee waiver.",
    },
    {
      question: "Are other scholarships available?",
      answer:
        "Yes. Merit-based scholarships, plus additional support for female candidates and for wards of defence personnel. The admissions team will confirm your eligibility for 2027–28.",
    },
    {
      question: "Is hostel accommodation available?",
      answer:
        "Yes, the Dehradun campus has on-campus hostels. Ask your counsellor about room options and fees.",
    },
    {
      question: "Where is the campus?",
      answer:
        "566/6, Bell Road, Society Area, Clement Town, Dehradun, Uttarakhand 248002.",
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faqs"
      className="w-full bg-[#F4F4FC] px-4 py-14 sm:px-6 sm:py-16 md:px-8 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION HEADING - MATCHING PROGRAMMES */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-[#2455C5]">
            FAQs
          </p>

          <h2 className="text-3xl font-bold leading-tight text-[#10264B] sm:text-4xl lg:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-500 sm:text-base">
            Find answers to common questions about admissions, programmes,
            scholarships and campus life at Graphic Era.
          </p>
        </div>

        {/* FAQ ACCORDION */}
        <div className="mx-auto max-w-5xl rounded-2xl bg-white px-4 py-2 shadow-sm sm:rounded-3xl sm:px-6 sm:py-3 lg:px-8">

          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-200 last:border-b-0"
            >

              {/* QUESTION */}
              <button
                type="button"
                onClick={() => toggleFAQ(index)}
                aria-expanded={openIndex === index}
                className="flex w-full items-center justify-between gap-3 py-5 text-left sm:gap-5 sm:py-6"
              >
                <span className="text-base font-bold leading-snug text-[#10264B] sm:text-lg">
                  {faq.question}
                </span>

                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-200 text-xl text-[#10264B] transition sm:h-9 sm:w-9 ${
                    openIndex === index
                      ? "border-[#FFC51B] bg-[#FFC51B]"
                      : "bg-white"
                  }`}
                >
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {/* ANSWER */}
              {openIndex === index && (
                <div className="pb-5 pr-2 text-sm leading-relaxed text-gray-600 sm:pb-6 sm:pr-10 sm:text-base">
                  {faq.answer}
                </div>
              )}

            </div>
          ))}

        </div>

        

      </div>
    </section>
  );
};

export default FAQs;
