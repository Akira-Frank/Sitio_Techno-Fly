import { useContext, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import logoTechnoFly from "../../assets/logo-technofly.png";

export default function Navbar() {
    const { language, setLanguage, t } = useContext(LanguageContext);
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { href: "#problema", label: t.nav_problem },
        { href: "#enfoque", label: t.nav_approach },
        { href: "#industrias", label: t.nav_industries },
        { href: "#caso", label: t.nav_case },
        { href: "#demos", label: t.nav_demos },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-md">
            <div className="h-1 w-full bg-techno-dark"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                <a
                    href="#inicio"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center transition hover:opacity-80 shrink-0"
                    aria-label="Techno-Fly (Home)"
                >
                    <img
                        src={logoTechnoFly}
                        alt="Techno-Fly Ingenio Mexicano"
                        className="h-12 sm:h-[64px] w-auto object-contain py-1"
                    />
                </a>

                {/* Desktop navigation */}
                <div className="hidden lg:flex items-center gap-7 text-sm text-slate-600">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="hover:text-techno-dark transition"
                        >
                            {link.label}
                        </a>
                    ))}
                </div>

                {/* Right controls: Language + CTA + Mobile Menu Button */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <div className="flex items-center gap-1 sm:gap-1.5 text-xs text-slate-500">
                        {["es", "en", "de"].map((lang, idx) => (
                            <span key={lang} className="inline-flex items-center gap-1 sm:gap-1.5">
                                {idx > 0 && <span className="text-slate-300">/</span>}
                                <button
                                    type="button"
                                    onClick={() => setLanguage(lang)}
                                    className={`px-1.5 sm:px-2 py-1 rounded-md font-medium transition ${
                                        language === lang
                                            ? "text-techno-dark bg-techno-dark/10"
                                            : "hover:text-slate-900 hover:bg-slate-100/70"
                                    }`}
                                    aria-pressed={language === lang}
                                >
                                    {lang.toUpperCase()}
                                </button>
                            </span>
                        ))}
                    </div>

                    <a
                        href="#contacto"
                        className="hidden sm:inline-flex items-center rounded-lg bg-techno-dark px-4 py-2 text-xs font-medium text-white hover:bg-techno-mid transition shadow-sm"
                    >
                        {t.nav_cta}
                    </a>

                    {/* Mobile / Tablet hamburger button */}
                    <button
                        type="button"
                        onClick={() => setMobileOpen((prev) => !prev)}
                        className="lg:hidden inline-flex items-center justify-center p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition"
                        aria-label="Toggle menu"
                        aria-expanded={mobileOpen}
                    >
                        {mobileOpen ? (
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile dropdown menu */}
            {mobileOpen && (
                <div className="lg:hidden border-t border-slate-200/80 bg-white px-6 py-4 shadow-lg">
                    <div className="flex flex-col space-y-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setMobileOpen(false)}
                                className="py-2.5 text-sm font-medium text-slate-700 hover:text-techno-dark transition"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-100">
                        <a
                            href="#contacto"
                            onClick={() => setMobileOpen(false)}
                            className="w-full inline-flex justify-center items-center rounded-lg bg-techno-dark px-4 py-2.5 text-sm font-medium text-white hover:bg-techno-mid transition shadow-sm"
                        >
                            {t.nav_cta}
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
