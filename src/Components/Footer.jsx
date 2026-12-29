import { Link } from "react-router-dom"

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-[#0B1933] via-[#10264B] to-[#18345F] text-white px-6 md:px-10 pt-16 pb-6">

      <div className="max-w-7xl mx-auto">

        {/* University Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8">
          Graphic Era (Deemed to be University) Admissions 2027
        </h2>

        {/* Disclaimer */}
        <div className="max-w-5xl mx-auto text-sm md:text-base text-gray-300 leading-relaxed text-justify mb-10">

          <p>
            <span className="font-bold text-[#FFC51B]">Disclaimer:</span>{" "}
            This website operates exclusively as a marketing and informational
            service partner. All images, logos, and content displayed on this
            platform are provided solely for illustrative and informational
            purposes and may not accurately represent the actual characteristics,
            facilities, or offerings of the university. Graphic Era (Deemed to be
            University) reserves the right to request the correction, modification,
            or removal of any content it deems inaccurate, outdated, or misleading.
          </p>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-600"></div>

        {/* Copyright and Policy */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6 text-sm text-gray-300 text-center">

          <p>
            © 2026 Graphic Era (Deemed to be University). All Rights Reserved.
          </p>

         <Link
  to="/privacy-policy"
  className="underline hover:text-[#FFC51B] transition duration-300"
>
  Privacy Policy
</Link>

        </div>

      </div>

    </footer>
  );
}

export default Footer
