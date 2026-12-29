

const Admission = () => {
  const steps = [
    {
      number: "01",
      title: "Choose your programme",
      description:
        "Explore 140+ programmes and shortlist the ones that fit your interests.",
    },
    {
      number: "02",
      title: "Start your application",
      description:
        "Fill the enquiry form online, or begin at a campus admission centre.",
    },
    {
      number: "03",
      title: "Keep documents ready",
      description:
        "Mark sheets, certificates, ID proof and photographs for upload.",
    },
    {
      number: "04",
      title: "Review your details",
      description:
        "Check every field and attachment before you submit to avoid delays.",
    },
    {
      number: "05",
      title: "Pay the application fee",
      description:
        "Pay securely online with UPI, card or net banking.",
    },
    {
      number: "06",
      title: "Confirm your seat",
      description:
        "Pay the course fee after provisional allotment and receive your joining details.",
    },
  ];

  return (
    <section
      id="admissions"
      className="w-full overflow-hidden bg-white px-4 py-14 sm:px-6 sm:py-16 md:px-8 lg:py-20"
    >
      <div className="mx-auto w-full max-w-5xl">

        {/* SECTION LABEL - CENTERED */}
        <p className="mb-8 text-center text-xs font-bold uppercase tracking-widest text-[#2455C5] sm:text-sm">
          Admission Process
        </p>

        {/* SECTION HEADING */}
        <div className="mb-8 grid grid-cols-1 items-end gap-4 md:grid-cols-2 md:gap-10 lg:mb-10">
          <div>
            <h2 className="text-3xl font-bold leading-tight text-[#10264B] sm:text-4xl">
              Enroll in{" "}
              <span className="rounded-md bg-[#FFC51B] px-2 py-1">
                6 simple steps.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-gray-500 md:justify-self-end">
            A paperless, tracked process. Our counsellors help you at every step.
          </p>
        </div>

        {/* ADMISSION TIMELINE */}
        <div className="relative mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-8 lg:grid-cols-6 lg:grid-rows-1 lg:gap-4 lg:gap-y-0">

          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative flex items-start gap-4 lg:block"
            >

              {/* Timeline connector */}
              <div className="absolute bottom-[-25px] left-[17px] top-10 border-l-2 border-dashed border-gray-300 sm:hidden" />

              <div className="group relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#10264B] transition-colors duration-300 hover:bg-[#FFC51B] lg:mb-4">
                <span className="text-xs font-bold text-[#FFC51B] transition-colors duration-300 group-hover:text-[#10264B]">
                  {step.number}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="mb-2 text-sm font-bold leading-tight text-[#10264B] sm:text-base lg:text-sm">
                  {step.title}
                </h3>

                <p className="text-xs leading-relaxed text-gray-500 sm:text-sm lg:text-xs">
                  {step.description}
                </p>
              </div>

            </div>
          ))}

        </div>

        {/* SCHOLARSHIP SECTION */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

          {/* LEFT GECET CARD */}
          <div className="relative overflow-hidden rounded-2xl bg-[#10264B] p-5 text-white sm:p-7">

            {/* Background decoration */}
            <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10"></div>
            <div className="absolute -right-10 -top-12 h-60 w-60 rounded-full border border-white/10"></div>

            <div className="relative z-10">

              <span className="mb-4 inline-block rounded-full bg-[#FFC51B]/20 px-3 py-1 text-[10px] font-bold tracking-wider text-[#FFC51B]">
                SCHOLARSHIP ENTRANCE TEST
              </span>

              <h3 className="mb-1 text-3xl font-extrabold sm:text-4xl">
                GECET
              </h3>

              <p className="mb-6 text-xs font-semibold text-gray-300 sm:text-sm">
                Graphic Era Common Entrance Test
              </p>

              <div className="mb-5 rounded-xl border border-white/20 bg-white/5 p-4">
                <p className="mb-1 text-xs text-gray-300">
                  Scholarships worth up to
                </p>

                <h4 className="text-3xl font-extrabold text-[#FFC51B] sm:text-4xl">
                  ₹100 Crore
                </h4>
              </div>

              <div className="mb-6 space-y-3">

                {[
                  "Up to 100% tuition fee waiver based on GECET performance",
                  "All-India, merit-based and transparent selection",
                  "Guaranteed admission for toppers",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FFC51B] text-[10px] font-bold text-[#10264B]">
                      ✓
                    </span>

                    <p className="text-xs leading-relaxed text-gray-200 sm:text-sm">
                      {item}
                    </p>
                  </div>
                ))}

              </div>

              <a
                href="#hero"
                className="inline-flex items-center gap-3 rounded-full bg-[#FFC51B] px-5 py-3 text-xs font-bold text-[#10264B] transition hover:bg-yellow-400 sm:text-sm"
              >
                Enquire about GECET →
              </a>

            </div>
          </div>

          {/* RIGHT SCHOLARSHIP BENEFITS */}
          <div className="flex min-w-0 flex-col gap-3">

            {/* 100% */}
            <div className="flex flex-col items-start gap-3 rounded-2xl border border-gray-200 border-l-4 border-l-[#FFC51B] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5">

              <h3 className="shrink-0 text-3xl font-extrabold text-[#A98200] sm:text-4xl">
                100%
              </h3>

              <div className="min-w-0">
                <h4 className="text-sm font-bold text-[#10264B]">
                  GECET top scorers
                </h4>

                <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                  Full tuition fee waiver for a GECET score of 97.5–100,
                  plus merit-based scholarships in all courses.
                </p>
              </div>

            </div>

            {/* 10% */}
            <div className="flex flex-col items-start gap-3 rounded-2xl border border-gray-200 border-l-4 border-l-[#2455C5] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5">

              <h3 className="shrink-0 text-3xl font-extrabold text-[#2455C5] sm:text-4xl">
                10%
              </h3>

              <div className="min-w-0">
                <h4 className="text-sm font-bold text-[#10264B]">
                  For female candidates
                </h4>

                <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                  Additional support for women in higher education.
                </p>
              </div>

            </div>

            {/* 5% */}
            <div className="flex flex-col items-start gap-3 rounded-2xl border border-gray-200 border-l-4 border-l-[#10264B] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5">

              <h3 className="shrink-0 text-3xl font-extrabold text-[#10264B] sm:text-4xl">
                5%
              </h3>

              <div className="min-w-0">
                <h4 className="text-sm font-bold text-[#10264B]">
                  Wards of defence personnel
                </h4>

                <p className="mt-1 text-xs leading-relaxed text-gray-500 sm:text-sm">
                  Tuition fee waiver in gratitude for their service.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* FOOTNOTE */}
        <p className="mt-4 text-[10px] leading-relaxed text-gray-400">
          Scholarship figures as published on geu.ac.in. Eligibility and
          applicable policies should be confirmed with the admissions team.
        </p>

      </div>
    </section>
  );
};

export default Admission;
