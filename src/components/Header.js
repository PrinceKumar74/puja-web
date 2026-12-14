
import React, { useState, useEffect } from "react";
import { Sparkles, Menu, X, ChevronRight } from "lucide-react";

export default function Header({ committeeName }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Hide header on scroll down, show on scroll up
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (menuOpen) {
        setIsVisible(true);
        lastScrollY = currentScrollY;
        return;
      }

      if (currentScrollY <= 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menuOpen]);

  const navLinks = [
    { name: "Pandal", href: "#pandal" },
    { name: "Program", href: "#program" },
    { name: "Chanda / QR", href: "#chanda" },
    { name: "Team", href: "#team" },
  ];
  
  return (
    <header
      className={`relative w-full max-w-full overflow-x-clip bg-gradient-to-r from-amber-500 via-yellow-500 to-orange-500 text-white shadow-lg sticky top-0 z-50 transition-transform duration-300 ease-in-out ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Navbar */}
      <nav className="w-full max-w-5xl mx-auto px-3 sm:px-5 md:px-6 py-3">
        <div className="flex items-center justify-between gap-2">
  
          <a
            href="#pandal"
            onClick={() => setMenuOpen(false)}
            className="min-w-0 flex-1 font-bold text-sm min-[375px]:text-base sm:text-lg md:text-xl truncate"
          >
            {committeeName}
          </a>
  
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-semibold shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="hover:text-amber-100 transition"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="md:hidden shrink-0 w-10 h-10 flex items-center justify-center rounded-lg bg-white/20 active:bg-white/30"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="md:hidden absolute left-0 right-0 top-full w-full px-3 pt-2 pb-3">
            <div className="bg-white rounded-xl shadow-xl p-2 border border-amber-100">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between min-h-12 px-4 py-3 rounded-lg text-amber-900 font-semibold text-sm hover:bg-amber-50 active:bg-amber-100"
                >
                  {link.name}
                  <ChevronRight size={18} className="text-amber-600" />
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="w-full max-w-4xl mx-auto px-3 sm:px-5 py-7 min-[375px]:py-8 sm:py-10 md:py-12 text-center">

        <div className="inline-flex max-w-full items-center justify-center gap-2 bg-white/20 px-3 sm:px-4 py-2 rounded-full text-[11px] min-[375px]:text-xs sm:text-sm font-medium mb-4">
          <Sparkles size={15} className="shrink-0" />
          <span>Vasant Panchami Mahotsav 2027</span>
        </div>

        <h1 className="text-2xl min-[375px]:text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 drop-shadow leading-tight break-words">
          {committeeName}
        </h1>

        <p className="text-xs min-[375px]:text-sm sm:text-base md:text-lg text-amber-100 max-w-2xl mx-auto leading-relaxed">
          "Ya Kundendu Tushara Hara Dhavala" — Aap sabhi ka hamare bhavya Saraswati Puja Pandal mein hardik swagat hai.
        </p>

        <div className="mt-5">
          <a
            href="#pandal"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center justify-center bg-white text-amber-700 hover:bg-amber-50 px-6 py-3 rounded-full text-sm font-bold shadow-md active:scale-95 transition"
          >
            Explore Pandal
          </a>
        </div>
      </div>
    </header>
  );
}
