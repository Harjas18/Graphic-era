
const About = () => {
  return (
    <section
      id="about"
      className="w-full overflow-hidden bg-white px-4 py-14 sm:px-6 md:px-8 md:py-16 lg:py-20"
    >
      <div className="mx-auto w-full max-w-7xl">

        {/* SECTION LABEL - CENTERED ACROSS FULL SECTION */}
        <p className="mb-8 text-center text-xs font-extrabold uppercase tracking-widest text-[#2455C5] sm:text-sm">
          About the University
        </p>

        {/* MAIN ABOUT CONTENT - TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-6 lg:gap-12">

          {/* LEFT CONTENT */}
          <div className="min-w-0">

            <h2 className="mb-5 text-3xl font-bold leading-tight text-[#10264B] sm:text-4xl lg:text-[40px]">
              A <span className="rounded bg-[#FFC51B] px-2 py-1">
                NAAC A+
              </span> university at the foot of the Himalayas.
            </h2>

            <p className="mb-7 text-base leading-relaxed text-gray-600 lg:text-lg">
              Graphic Era (Deemed to be University), Dehradun brings
              together industry-aligned programmes, research labs and
              a strong placement record on a green campus in the Doon Valley.
            </p>

            {/* RANKING CARDS */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">

              {/* Card 1 */}
              <div className="min-w-0 rounded-xl bg-[#FFC51B] p-3 sm:p-5">
                <h3 className="text-2xl font-bold text-[#10264B] sm:text-3xl">
                  #48
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#10264B] sm:text-base">
                  NIRF 2025
                </p>
                <p className="text-xs text-[#10264B]/75 sm:text-sm">
                  University Category
                </p>
              </div>

              {/* Card 2 */}
              <div className="min-w-0 rounded-xl bg-[#10264B] p-3 sm:p-5">
                <h3 className="text-2xl font-bold text-[#FFC51B] sm:text-3xl">
                  #52
                </h3>
                <p className="mt-2 text-sm text-white sm:text-base">
                  NIRF 2025
                </p>
                <p className="text-xs text-gray-300 sm:text-sm">
                  Engineering Category
                </p>
              </div>

              {/* Card 3 */}
              <div className="min-w-0 rounded-xl bg-[#10264B] p-3 sm:p-5">
                <h3 className="text-2xl font-bold text-[#FFC51B] sm:text-3xl">
                  #52
                </h3>
                <p className="mt-2 text-sm text-white sm:text-base">
                  Management
                </p>
                <p className="text-xs text-gray-300 sm:text-sm">
                  NIRF 2025
                </p>
              </div>

              {/* Card 4 */}
              <div className="min-w-0 rounded-xl bg-[#10264B] p-3 sm:p-5">
                <h3 className="text-xl font-bold text-[#FFC51B] sm:text-3xl">
                  DIAMOND
                </h3>
                <p className="mt-2 text-sm text-white sm:text-base">
                  Rating
                </p>
                <p className="text-xs text-gray-300 sm:text-sm">
                  QS I GAUGE
                </p>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="h-[280px] w-full min-w-0 overflow-hidden rounded-2xl sm:h-[380px] md:h-[420px] lg:h-[550px]">
            <img
              src="https://cdn.collegewollege.com/storage/colleges/banners/vEXojdhWDk5MNuU0EnmoXeF6dvT8CdagNMH4GYDY.webp"
              alt="Graphic Era University"
              className="h-full w-full object-contain"
              style={{
                transform: "scale(1.2)",
              }}
            />
          </div>

        </div>

        {/* ACCREDITATION LOGOS */}
        <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:grid-cols-3 sm:gap-4 lg:mt-20 lg:grid-cols-6">

          {/* NBA */}
          <div className="flex h-32 flex-col items-center justify-center rounded-2xl border border-gray-200 p-3 sm:h-36 sm:p-5">
            <img
              src="https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/accreditations/nba-320.webp?1796379847"
              alt="NBA"
              className="h-16 w-full object-contain"
            />
            <p className="mt-2 text-sm font-semibold text-gray-600">NBA</p>
          </div>

          {/* QS */}
          <div className="flex h-32 flex-col items-center justify-center rounded-2xl border border-gray-200 p-3 sm:h-36 sm:p-5">
            <img
              src="https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/accreditations/qs-320.webp?1796379847"
              alt="QS"
              className="h-16 w-full object-contain"
            />
            <p className="mt-2 text-sm font-semibold text-gray-600">QS</p>
          </div>

          {/* NIRF */}
          <div className="flex h-32 flex-col items-center justify-center rounded-2xl border border-gray-200 p-3 sm:h-36 sm:p-5">
            <img
              src="https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/accreditations/nirf-320.webp?1796379847"
              alt="NIRF"
              className="h-16 w-full object-contain"
            />
            <p className="mt-2 text-sm font-semibold text-gray-600">NIRF</p>
          </div>

          {/* NAAC */}
          <div className="flex h-32 flex-col items-center justify-center rounded-2xl border border-gray-200 p-3 sm:h-36 sm:p-5">
            <img
              src="https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/accreditations/naac-a-320.webp?1796379847"
              alt="NAAC"
              className="h-16 w-full object-contain"
            />
            <p className="mt-2 text-sm font-semibold text-gray-600">NAAC A+</p>
          </div>

          {/* UGC */}
          <div className="flex h-32 flex-col items-center justify-center rounded-2xl border border-gray-200 p-3 sm:h-36 sm:p-5">
            <img
              src="https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/accreditations/ugc-320.webp?1796379847"
              alt="UGC"
              className="h-16 w-full object-contain"
            />
            <p className="mt-2 text-sm font-semibold text-gray-600">UGC</p>
          </div>

          {/* AICTE */}
          <div className="flex h-32 flex-col items-center justify-center rounded-2xl border border-gray-200 p-3 sm:h-36 sm:p-5">
            <img
              src="https://in4cdn.npfs.co/uploads/template/6861/3305/publish/images/img/accreditations/aicte-320.webp?1796379847"
              alt="AICTE"
              className="h-16 w-full object-contain"
            />
            <p className="mt-2 text-sm font-semibold text-gray-600">AICTE</p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
