
import { useState, useRef, useEffect } from "react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

useEffect(() => {
  const handleClickOutside = (event) => {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setMenuOpen(false);
    }
  };

  document.addEventListener("mousedown", handleClickOutside);

  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Why GEU", href: "#why-geu" },
    { name: "Programmes", href: "#programmes" },
    { name: "Placements", href: "#placements" },
    
    { name: "Admissions", href: "#admissions" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#10264B] px-4 py-4 md:px-8 md:py-5">
      <div className="relative mx-auto flex w-full items-center justify-between rounded-full bg-[#F5F6F9] px-5 py-3 md:px-8">

        {/* University Name */}
        <div className="whitespace-nowrap text-lg font-bold text-[#10213F] md:text-xl">
          Graphic Era University
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-5 whitespace-nowrap text-[14px] font-semibold text-[#10213F] lg:flex xl:gap-7 xl:text-[16px]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="transition hover:text-[#2455C5]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Desktop Apply Now */}
        <a
          href="#hero"
          className="hidden shrink-0 items-center gap-3 rounded-full bg-[#FFC51B] px-6 py-3 text-[15px] font-bold text-[#10213F] transition hover:bg-[#eeb400] lg:flex"
        >
          Apply now <span className="text-xl">→</span>
        </a>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#10213F] transition hover:bg-gray-200 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? (
            <span className="text-3xl leading-none">×</span>
          ) : (
            <span className="text-2xl leading-none">☰</span>
          )}
        </button>
      </div>
{/* Mobile Dropdown Menu */}
{menuOpen && (
  <div
  ref={menuRef}
  className="absolute left-4 right-4 top-full mt-3 rounded-2xl bg-[#F5F6F9] p-5 shadow-xl lg:hidden"
>
    <div className="flex flex-col gap-2">
      {navLinks.map((link, index) => (
        <a
          key={link.name}
          href={link.href}
          onClick={() => setMenuOpen(false)}
          className={`rounded-lg px-4 py-3 font-semibold transition duration-300 ${
            index % 2 === 0
              ? "bg-[#10264B] text-white hover:bg-[#1B3B70]"
              : "bg-[#E8ECF5] text-[#10213F] hover:bg-[#D8E1F2]"
          }`}
        >
          {link.name}
        </a>
      ))}

            <a
              href="#apply"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-3 rounded-full bg-[#FFC51B] px-6 py-3 font-bold text-[#10213F] transition hover:bg-[#eeb400]"
            >
              Apply now <span className="text-xl">→</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
