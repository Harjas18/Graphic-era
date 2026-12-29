

function FinalCTA() {
  return (
    <section className="relative w-full overflow-hidden bg-white pt-8 sm:pt-10">

      <div
        className="w-full bg-gradient-to-r from-[#2455C5] via-[#173D87] to-[#10264B] px-4 py-12 text-center text-white sm:px-6 sm:py-14 md:py-16"
        style={{
          clipPath:
            "polygon(0 8%, 5% 2%, 10% 7%, 16% 0, 22% 7%, 28% 2%, 34% 8%, 40% 1%, 46% 7%, 52% 2%, 58% 8%, 64% 1%, 70% 7%, 76% 2%, 82% 8%, 88% 1%, 94% 7%, 100% 2%, 100% 100%, 0 100%)"
        }}
      >

        <p className="mb-3 text-xs font-bold uppercase tracking-[2px] text-[#FFC51B] sm:text-sm sm:tracking-[3px]">
          Sessions Open 2027–28
        </p>

        <h2 className="mx-auto max-w-4xl text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl lg:text-5xl">
          Your pass to 2027-2028 is
          <span className="block text-[#FFC51B]">
            One Step away
          </span>
        </h2>

        <a
          href="#apply"
          className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#FFC51B] px-6 py-3 text-sm font-bold text-[#10264B] transition duration-300 hover:-translate-y-1 hover:bg-yellow-300 sm:mt-7 sm:px-8 sm:py-3.5 sm:text-base"
        >
          Apply Now
          <span className="text-xl">→</span>
        </a>

      </div>
    </section>
  );
}

export default FinalCTA;
