import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

export default function ApproachModel() {
    const { t } = useContext(LanguageContext);

    return (
        <section id="enfoque" className="py-24 bg-slate-50 border-b border-slate-200/70">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header */}
                <div className="max-w-3xl">
                    <p className="text-xs tracking-[0.22em] text-techno-dark font-medium">
                        {t.approach_kicker}
                    </p>

                    <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-primary leading-tight">
                        {t.approach_title}
                    </h2>

                    <p className="mt-4 text-slate-600 leading-relaxed">
                        {t.approach_text}
                    </p>
                </div>

                {/* 4-Phase Intervention Model Timeline */}
                <div className="mt-12 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
                        <p className="text-xs tracking-[0.2em] text-techno-dark font-semibold uppercase">
                            {t.model_kicker}
                        </p>
                        <p className="text-xs text-slate-500">
                            {t.model_subtitle}
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {t.model_steps.map((step, idx) => (
                            <div
                                key={step}
                                className="relative rounded-xl border border-slate-200/70 bg-slate-50/70 p-5"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-techno-dark text-xs font-semibold text-white">
                                        0{idx + 1}
                                    </span>
                                    <span className="text-[11px] tracking-[0.18em] text-slate-400 uppercase">
                                        {t.model_step_prefix} {idx + 1}
                                    </span>
                                </div>
                                <h3 className="mt-4 text-sm font-semibold text-slate-900">
                                    {step}
                                </h3>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Core Capabilities Grid */}
                <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {t.approach_items.map((item, idx) => (
                        <div key={item.title} className="card p-6">
                            <div className="flex items-center gap-2 text-xs font-medium text-techno-dark">
                                <span className="h-1.5 w-1.5 rounded-full bg-techno-dark" />
                                <span className="tracking-[0.18em] uppercase">
                                    0{idx + 1}
                                </span>
                            </div>
                            <h3 className="mt-3 text-base font-semibold text-slate-900">
                                {item.title}
                            </h3>
                            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Compact Principles Strip */}
                <div className="mt-10 pt-8 border-t border-slate-200/80">
                    <p className="text-xs tracking-[0.2em] text-slate-400 uppercase mb-4">
                        {t.principles_title}
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                        {t.principles_items.map((principle) => (
                            <span
                                key={principle}
                                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs text-slate-700"
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-techno-light" />
                                {principle}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
