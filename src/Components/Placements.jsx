const Placements = () => {
  const companies = [
    {
      name: "Amazon",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Amazon_logo_plain.svg",
    },
    {
      name: "Adobe",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Adobe_Corporate_logo.svg",
    },
    {
      name: "Goldman Sachs",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Goldman_Sachs_2022_Black.svg",
    },
    {
      name: "Morgan Stanley",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Morgan_Stanley_Logo_2024.svg",
    },
    {
      name: "D.E. Shaw",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/D._E._Shaw_%26_Co._Logo.svg",
    },
    {
      name: "American Express",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/American%20Express.png",
    },
    {
      name: "Deutsche Bank",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Deutsche_Bank_logo.svg",
    },
    {
      name: "BNY Mellon",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Bank_of_New_York_Mellon_logo.svg",
    },
    {
      name: "Flipkart",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Flipkart_logo_%282026%29.svg",
    },
    {
      name: "Nasdaq",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/NASDAQ_logo.svg",
    },
    {
      name: "Uber",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Uber_logo.svg",
    },
    {
      name: "Microsoft",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Microsoft_logo_(2012).svg",
    },
    {
      name: "PayPal",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/PayPal.svg",
    },
    {
      name: "Informatica",
      logo: "https://www.informatica.com/content/dam/informatica-com/en/images/cc02v2/logo-informatica.svg",
    },
    {
      name: "Zscaler",
      logo: "https://cdn.brandkit.superlabs.co/assets/zscaler.com/b162a59c6cdbf24af4c1.svg",
    },
    {
      name: "Google",
      logo: "https://www.gstatic.com/images/branding/googlelogo/svg/googlelogo_clr_74x24px.svg",
    },
    {
      name: "Volvo",
      logo: "https://commons.wikimedia.org/wiki/Special:FilePath/Volvo%20Iron%20Mark%20-%20black.svg",
    },
  ];

  return (
    <section
      id="placements"
      className="relative overflow-hidden bg-[#10264B] py-20 text-white"
    >
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[600px] w-[600px] rounded-full border border-white/5" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-[450px] w-[450px] rounded-full border border-white/5" />

      <div className="relative z-10 mx-auto max-w-7xl px-8">

        {/* SECTION LABEL - CENTERED */}
        <p className="mb-3 text-center text-sm font-bold uppercase tracking-[0.2em] text-[#FFC51B]">
          Career Outcomes
        </p>

        {/* HEADING + PACKAGE */}
        <div className="mb-16 grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10">

          {/* LEFT HEADING */}
          <div className="text-center md:text-left">
            <h2 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Placements at
              <span className="block text-[#FFC51B]">
                Graphic Era.
              </span>
            </h2>
          </div>

          {/* HIGHEST PACKAGE */}
          <div className="text-center">
            <h3 className="text-6xl font-extrabold tracking-tight text-[#FFC51B] md:text-8xl">
              ₹61.99 L
            </h3>

            <p className="mt-3 text-base font-semibold text-white">
              Highest Package, Batch 2025
            </p>
          </div>

        </div>

        {/* RECRUITER HEADING */}
        <h3 className="mb-6 text-xl font-bold md:text-2xl">
          Recruiters that hire from Graphic Era
        </h3>

        {/* FIRST STRIP - LEFT TO RIGHT */}
        <div className="marquee-container mb-4">
          <div className="marquee-track marquee-right">
            {[...companies, ...companies].map((company, index) => (
              <div
                key={`right-${index}`}
                className="flex h-16 w-44 shrink-0 items-center justify-center rounded-xl bg-white px-6 shadow-sm"
              >
                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="h-10 w-32 object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* SECOND STRIP - RIGHT TO LEFT */}
        <div className="marquee-container mb-4">
          <div className="marquee-track marquee-left">
            {[...companies, ...companies].map((company, index) => (
              <div
                key={`left-${index}`}
                className="flex h-16 w-44 shrink-0 items-center justify-center rounded-xl bg-white px-6 shadow-sm"
              >
                <img
                  src={company.logo}
                  alt={`${company.name} logo`}
                  className="h-10 w-32 object-contain"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Placements;