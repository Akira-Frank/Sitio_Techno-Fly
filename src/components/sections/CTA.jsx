import { useContext, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";
import { CONTACT_EMAIL, FORM_ENDPOINT } from "../../config/site";

export default function CTA() {
    const { t, language } = useContext(LanguageContext);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");
    const [selectedChallenge, setSelectedChallenge] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrorMessage("");

        const formData = new FormData(e.target);

        // Anti-spam: el campo oculto "_gotcha" solo lo llenan los bots.
        if (formData.get("_gotcha")) {
            setIsSubmitted(true);
            return;
        }

        // Sin endpoint configurado: nunca simular éxito en producción.
        if (!FORM_ENDPOINT) {
            if (import.meta.env.DEV) {
                console.warn("FORM_ENDPOINT vacío (src/config/site.js): éxito simulado solo en desarrollo.");
                setIsSubmitted(true);
            } else {
                setErrorMessage(t.cta_form_error);
            }
            return;
        }

        formData.append("_subject", "Solicitud de diagnóstico — Techno-Fly");
        formData.append("language", language);
        setIsSubmitting(true);

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: "POST",
                body: formData,
                headers: { Accept: "application/json" },
            });

            if (response.ok) {
                setIsSubmitted(true);
            } else {
                setErrorMessage(t.cta_form_error);
            }
        } catch {
            setErrorMessage(t.cta_form_error);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contacto" className="py-24 bg-slate-950 text-white border-t border-slate-800">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    {/* Left Column: Copy */}
                    <div className="lg:col-span-5 lg:pt-4">
                        <p className="text-xs tracking-[0.22em] text-techno-light font-medium">
                            {t.cta_kicker}
                        </p>

                        <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
                            {t.cta_final_title}
                        </h2>

                        <p className="mt-6 text-base sm:text-lg text-white/65 leading-relaxed">
                            {t.cta_text}
                        </p>

                        <div className="mt-8 flex items-center gap-3 text-sm text-white/70">
                            <svg className="w-5 h-5 text-techno-light shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span>{t.cta_session_note}</span>
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-800/80 text-sm text-white/55">
                            <p>{t.cta_alt_contact}</p>
                            <a
                                href={`mailto:${CONTACT_EMAIL}`}
                                className="mt-2 inline-flex items-center gap-2 text-techno-light hover:underline font-medium"
                            >
                                {CONTACT_EMAIL}
                            </a>
                        </div>
                    </div>

                    {/* Right Column: Low-Friction Form */}
                    <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
                        {isSubmitted ? (
                            <div className="text-center py-14 px-4">
                                <div className="w-16 h-16 bg-techno-dark/30 text-techno-light border border-techno-light/30 rounded-full flex items-center justify-center mx-auto mb-6">
                                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-white">
                                    {t.cta_form_success}
                                </h3>
                                <p className="mt-3 text-sm text-white/60 max-w-md mx-auto">
                                    {t.cta_form_success_sub}
                                </p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <input
                                    type="text"
                                    name="_gotcha"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    aria-hidden="true"
                                    style={{ display: "none" }}
                                />
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1.5">
                                        <label htmlFor="name" className="block text-xs font-medium text-slate-300">
                                            {t.cta_form_name} *
                                        </label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-techno-light transition-colors"
                                        />
                                    </div>
                                    <div className="space-y-1.5">
                                        <label htmlFor="email" className="block text-xs font-medium text-slate-300">
                                            {t.cta_form_email} *
                                        </label>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            required
                                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-techno-light transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="company" className="block text-xs font-medium text-slate-300">
                                        {t.cta_form_company} *
                                    </label>
                                    <input
                                        type="text"
                                        id="company"
                                        name="company"
                                        required
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-techno-light transition-colors"
                                    />
                                </div>

                                {/* Quick-select challenge pills */}
                                <div className="space-y-2">
                                    <span className="block text-xs font-medium text-slate-300">
                                        {t.cta_form_challenge}
                                    </span>
                                    <input type="hidden" name="challenge" value={selectedChallenge} />
                                    <div className="flex flex-wrap gap-2">
                                        {(t.cta_form_challenges || []).map((chal) => {
                                            const active = selectedChallenge === chal;
                                            return (
                                                <button
                                                    key={chal}
                                                    type="button"
                                                    onClick={() => setSelectedChallenge(active ? "" : chal)}
                                                    className={`px-3 py-1.5 rounded-full text-xs transition border ${
                                                        active
                                                            ? "bg-techno-dark/30 border-techno-light text-techno-light font-medium"
                                                            : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                                                    }`}
                                                    aria-pressed={active}
                                                >
                                                    {chal}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                <div className="space-y-1.5">
                                    <label htmlFor="notes" className="block text-xs font-medium text-slate-300">
                                        {t.cta_form_notes}
                                    </label>
                                    <textarea
                                        id="notes"
                                        name="notes"
                                        rows={3}
                                        placeholder={t.cta_form_notes_placeholder}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-techno-light transition-colors resize-none"
                                    />
                                </div>

                                {errorMessage && (
                                    <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg px-3.5 py-2.5">
                                        {errorMessage}{" "}
                                        <a href={`mailto:${CONTACT_EMAIL}`} className="underline font-medium">
                                            {CONTACT_EMAIL}
                                        </a>
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className={`w-full btn btn-primary py-3.5 mt-2 flex justify-center items-center ${
                                        isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                                    }`}
                                >
                                    {isSubmitting && (
                                        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                    )}
                                    {isSubmitting ? t.cta_form_sending : t.cta_form_submit}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
