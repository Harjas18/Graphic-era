
const Hero = () => {
  return (
    <section 
    id="hero"
      className="relative scroll-mt-0 flex min-h-[calc(100svh-100px)] items-center overflow-hidden bg-cover bg-center px-4 pt-2 pb-4 sm:px-6 md:px-8"
      style={{
        backgroundImage:
          "url('https://geu.ac.in/frontend/assets/images/lagacy-img.webp')",
      }}
    >
      {/* Dark Navy Overlay */}
      <div className="absolute inset-0 bg-[#10264B]/80"></div>

      <div className="relative z-10 mx-auto w-full max-w-7xl py-1">

        <div className="flex flex-col items-stretch justify-between gap-6 lg:flex-row lg:items-center lg:gap-8">

          {/* Left Side - Hero Content */}
          <div className="w-full max-w-2xl lg:flex-1">

            <p className="mb-3 text-sm font-semibold text-[#FFC51B] sm:text-base">
              Graphic Era (Deemed to be University) · Dehradun
            </p>

            <h1
              className="mt-3 font-bold text-white text-[clamp(36px,6vw,52px)] leading-[1.04] tracking-[-0.025em] [font-family:var(--display)] [text-wrap:balance]"
              id="hero-title"
            >
              Admissions Open
              <br />
              <span className="text-[#FFC51B]">2027–28</span>
            </h1>

            <p className="mb-6 mt-4 max-w-xl text-base leading-relaxed text-gray-200 sm:text-lg">
              Apply to 140+ undergraduate, postgraduate, diploma and
              certificate programmes at a NAAC A+ university.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">

              <a
                href="#programmes"
                className="rounded-full bg-[#FFC51B] px-5 py-3 text-sm font-bold text-[#10213F] transition hover:bg-yellow-400 sm:px-7 sm:text-base"
              >
                Explore programmes →
              </a>

              <a
                href="#admissions"
                className="rounded-full border border-white px-5 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#10213F] sm:px-7 sm:text-base"
              >
                How to apply
              </a>

            </div>

            {/* Achievement Highlights */}
            <div className="mt-7 grid grid-cols-2 gap-y-6 border-t border-white/20 pt-5 sm:grid-cols-4 sm:gap-y-3">

              <div className="border-l-2 border-[#FFC51B] pl-3 sm:pl-4">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">#48</h3>
                <p className="mt-1 text-xs font-bold text-[#FFC51B] sm:text-sm">
                  NIRF 2025
                </p>
              </div>

              <div className="border-l border-white/20 pl-3 sm:pl-4">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">A+</h3>
                <p className="mt-1 text-xs font-bold text-[#FFC51B] sm:text-sm">
                  NAAC Grade
                </p>
              </div>

              <div className="border-l border-white/20 pl-3 sm:pl-4">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">₹61.99 L</h3>
                <p className="mt-1 text-xs font-bold text-[#FFC51B] sm:text-sm">
                  Top Package
                </p>
              </div>

              <div className="border-l border-white/20 pl-3 sm:pl-4">
                <h3 className="text-2xl font-bold text-white sm:text-3xl">240+</h3>
                <p className="mt-1 text-xs font-bold text-[#FFC51B] sm:text-sm">
                  Patents Granted
                </p>
              </div>

            </div>

          </div>

          {/* Right Side - Enquiry Form */}
          <div
  id="apply"
  className="w-full max-w-md shrink-0 scroll-mt-28 self-center rounded-2xl bg-white p-4 shadow-xl sm:p-5 lg:self-auto"
>

            <h2 className="mb-2 text-2xl font-bold text-[#10264B]">
              Enquire Now
            </h2>

            <p className="mb-5 text-sm text-gray-500">
              Fill in your details and our admission team will contact you.
            </p>

            
<form className="space-y-2" >

  <input
    type="text"
    
    placeholder="Full Name"
    required
    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none focus:border-[#10264B]"
  />

  <input
    type="email"
    placeholder="Email Address"
    required
    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none focus:border-[#10264B]"
  />

  <input
    type="tel"
    placeholder="Mobile Number"
    required
    inputMode="numeric"
    pattern="[0-9]{10}"
    minLength={10}
    maxLength={10}
    onInput={(e) => {
      e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "").slice(0, 10)
    }}
    title="Enter exactly 10 digits"
    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-800 outline-none focus:border-[#10264B]"
  />

  <select
    defaultValue=""
    required
    className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-600 outline-none focus:border-[#10264B]"
  >
    <option value="" disabled>Select Programme</option>
    <option>B.Tech</option>
    <option>M.Tech</option>
    <option>MBA</option>
    <option>BBA</option>
    <option>BCA</option>
    <option>MCA</option>
    <option>Other</option>
  </select>

 {/* State and City - Horizontal */}
<div className="grid grid-cols-2 gap-2">
  <select
    defaultValue=""
    required
    className="min-w-0 w-full rounded-lg border border-gray-300 px-3 py-3 text-sm text-gray-600 outline-none focus:border-[#10264B]"
  >
    <option value="" disabled>Select State</option>
    <option>Delhi</option>
    <option>Uttar Pradesh</option>
    <option>Uttarakhand</option>
    <option>Haryana</option>
    <option>Punjab</option>
    <option>Other</option>
  </select>

  <input
    type="text"
    placeholder="Enter City"
    required
    className="min-w-0 w-full rounded-lg border border-gray-300 px-3 py-3 text-sm text-gray-800 outline-none focus:border-[#10264B]"
  />
</div>

  <button
    type="submit"
    className="w-full rounded-lg bg-[#FFC51B] py-3 font-bold text-[#10213F] transition hover:bg-yellow-400"
  >
    Submit Enquiry →
  </button>

</form>


            <p className="mt-3 text-center text-xs text-gray-400">
              By submitting, you agree to be contacted by the university.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;
