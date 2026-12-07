import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import sloganTechnoFly from "../../assets/slogan-technofly.png";

export default function Footer() {
    const { t } = useContext(LanguageContext);

    return (
        <footer className="bg-white border-t border-slate-200/70">
            <div className="max-w-6xl mx-auto px-6 py-10">
                <div className="flex flex-col md:flex-row gap-6 md:gap-0 justify-between items-center">
                    <img
                        src={sloganTechnoFly}
                        alt="Techno-Fly"
                        className="h-10 md:h-12 w-auto object-contain opacity-90 hover:opacity-100 transition"
                    />

                    <span className="text-xs tracking-[0.18em] text-slate-400 text-center md:text-right">
                        {t.footer_tagline}
                    </span>
                </div>

                <div className="mt-8 border-t border-slate-100 w-full" />

                <div className="mt-8 flex flex-col items-center justify-center">
                    <div className="h-px w-16 bg-techno-dark opacity-40 mb-5"></div>

                    <p className="text-xs leading-relaxed text-slate-500 max-w-2xl text-center">
                        {t.footer_desc}
                    </p>
                </div>
            </div>
        </footer>
    );
}