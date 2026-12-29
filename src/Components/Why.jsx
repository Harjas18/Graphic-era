

const WhyGEU = () => {
  const reasons = [
    {
      number: "01",
      title: "Global exposure",
      description:
        "International collaborations, student exchange programmes and global internship opportunities.",
      image:
        "https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/why/global-exposure-flags-960.webp?1796379847",
      layout: "row-span-2",
    },
    {
      number: "02",
      title: "Top internships & placements",
      description:
        "Graduates hired by Google, Microsoft, Atlassian, DE Shaw and more.",
      image:
        "https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/why/placement-training-lab-960.webp?1796379847",
      layout: "col-span-2",
    },
    {
      number: "03",
      title: "Learn from experts",
      description:
        "The right mix of teaching style and content from experienced faculty.",
      image:
        "https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/why/expert-session-800.webp?1796379847",
      layout: "",
    },
    {
      number: "04",
      title: "240+",
      subtitle: "Patents granted",
      description: "Research and innovation across disciplines.",
      layout: "yellow",
    },
    {
      number: "05",
      title: "Accredited & approved",
      description:
        "NAAC A+, UGC and AICTE approved, with 6 NBA-accredited programmes.",
      image:
        "https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/why/academic-block-students-800.webp?1796379847",
      layout: "",
    },
    {
      number: "06",
      title: "Industry-aligned curriculum",
      description:
        "Built with industry experts so you learn practical, real-world skills.",
      image:
        "https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/why/workstation-lab-800.webp?1796379847",
      layout: "",
    },
  ];

  return (
    <section
      id="why-geu"
      className="relative overflow-hidden bg-[#102452] px-4 py-14 text-white sm:px-6 sm:py-16 md:px-8 lg:py-20"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute -right-32 -top-40 h-[350px] w-[350px] rounded-full border border-[#52658D] sm:h-[500px] sm:w-[500px] lg:right-10 lg:h-[650px] lg:w-[650px]"></div>
        <div className="absolute -right-20 -top-28 h-[280px] w-[280px] rounded-full border border-[#52658D] sm:h-[400px] sm:w-[400px] lg:right-24 lg:h-[520px] lg:w-[520px]"></div>
        <div className="absolute -bottom-72 -left-40 h-[450px] w-[450px] rounded-full border border-[#52658D] sm:h-[550px] sm:w-[550px] lg:h-[650px] lg:w-[650px]"></div>
        <div className="absolute -bottom-64 -left-20 h-[350px] w-[350px] rounded-full border border-[#52658D] sm:h-[420px] sm:w-[420px] lg:h-[500px] lg:w-[500px]"></div>
      </div>

      <div className="relative mx-auto w-full max-w-5xl">

        {/* CENTRED SECTION LABEL */}
        <p className="mb-3 text-center text-sm font-bold uppercase tracking-[0.2em] text-[#FFC51B]">
          Why Graphic Era
        </p>

        {/* SECTION HEADING */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Six reasons students{" "}
            <span className="text-[#FFC51B]">
              choose GEU.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-300 sm:text-base">
            Teaching, training and exposure that prepare you for
            the job you want, not just the degree.
          </p>
        </div>

        {/* REASONS GRID */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[185px_185px]">

          {reasons.map((reason) => (
            <div
              key={reason.number}
              className={`
                relative min-h-[210px] overflow-hidden rounded-2xl
                sm:min-h-[230px]
                lg:min-h-0
                ${reason.layout === "row-span-2" ? "lg:row-span-2" : ""}
                ${reason.layout === "col-span-2" ? "lg:col-span-2" : ""}
                ${reason.layout === "yellow" ? "bg-[#FFC51B] text-[#102452]" : "bg-[#172D59] text-white"}
              `}
            >
              {/* CARD IMAGE */}
              {reason.image && (
                <>
                  <img
                    src={reason.image}
                    alt={reason.title}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#08172F] via-[#08172F]/50 to-transparent"></div>
                </>
              )}

              {/* CARD CONTENT */}
              <div className="absolute inset-0 flex flex-col justify-end p-4 sm:p-5">

                <span
                  className={`mb-1 text-[11px] font-bold ${
                    reason.layout === "yellow"
                      ? "text-[#102452]"
                      : "text-[#FFC51B]"
                  }`}
                >
                  {reason.number}
                </span>

                <h3
                  className={`font-bold leading-tight ${
                    reason.layout === "yellow"
                      ? "mb-3 text-4xl sm:text-5xl"
                      : "text-lg sm:text-xl"
                  }`}
                >
                  {reason.title}
                </h3>

                {reason.subtitle && (
                  <p className="text-base font-bold">
                    {reason.subtitle}
                  </p>
                )}

                <p
                  className={`mt-1 text-xs leading-relaxed sm:text-sm ${
                    reason.layout === "yellow"
                      ? "text-[#102452]/80"
                      : "text-gray-200"
                  }`}
                >
                  {reason.description}
                </p>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default WhyGEU;
