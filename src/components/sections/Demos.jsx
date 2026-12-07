import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

export default function Demos() {
    const { t } = useContext(LanguageContext);
    const demos = t.demos_items || [];

    return (
        <section id="demos" className="py-24 bg-white border-t border-slate-200/70">
            <div className="max-w-6xl mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="text-xs tracking-[0.22em] text-techno-dark font-medium">
                        {t.demos_kicker}
                    </p>

                    <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-primary">
                        {t.demos_title}
                    </h2>

                    <p className="mt-4 text-slate-600 leading-relaxed">
                        {t.demos_subtitle}
                    </p>
                </div>

                <div className="mt-12 grid lg:grid-cols-3 gap-6">
                    {demos.map((demo) => (
                        <article
                            key={demo.id}
                            className="card p-7 flex flex-col justify-between border-slate-200/80 hover:border-techno-dark/40"
                        >
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-[11px] tracking-[0.2em] text-techno-dark font-semibold uppercase">
                                        {demo.vertical}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-techno-dark/10 px-2.5 py-1 text-[10px] font-medium tracking-wide text-techno-dark">
                                        <span className="h-1.5 w-1.5 rounded-full bg-techno-dark" />
                                        {t.demos_badge}
                                    </span>
                                </div>

                                <h3 className="mt-4 text-xl font-semibold text-slate-900">
                                    {demo.title}
                                </h3>

                                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                                    {demo.desc}
                                </p>

                                <ul className="mt-6 space-y-2.5">
                                    {demo.highlights.map((hl) => (
                                        <li
                                            key={hl}
                                            className="flex items-start gap-2.5 text-sm text-slate-700"
                                        >
                                            <svg
                                                className="w-4 h-4 text-techno-dark mt-0.5 shrink-0"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M5 13l4 4L19 7"
                                                />
                                            </svg>
                                            <span>{hl}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between">
                                <span className="text-xs font-mono text-slate-400">
                                    {demo.href}
                                </span>

                                <a
                                    href={demo.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-lg bg-techno-dark px-4 py-2.5 text-xs font-medium text-white hover:bg-techno-mid transition shadow-sm"
                                >
                                    <span>{t.demos_cta}</span>
                                    <svg
                                        className="w-3.5 h-3.5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M14 5h5m0 0v5m0-5L10 14M5 9v10h10"
                                        />
                                    </svg>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>

                <p className="mt-8 text-center text-xs text-slate-500">
                    {t.demos_note}
                </p>
            </div>
        </section>
    );
}
