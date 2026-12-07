import { useContext, useState } from "react";
import { LanguageContext } from "../../context/LanguageContext";

export default function Industries() {
    const { t } = useContext(LanguageContext);
    const [activeIdx, setActiveIdx] = useState(0);

    const items = t.industries_items || [];
    const current = items[activeIdx] || items[0];

    return (
        <section id="industrias" className="py-24 bg-white border-b border-slate-200/70">
            <div className="max-w-6xl mx-auto px-6">
                <div className="max-w-3xl mx-auto text-center">
                    <p className="text-xs tracking-[0.22em] text-techno-dark font-medium">
                        {t.industries_kicker}
                    </p>

                    <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-primary">
                        {t.industries_title}
                    </h2>

                    <p className="mt-4 text-slate-600 leading-relaxed">
                        {t.industries_subtitle}
                    </p>
                </div>

                {/* Interactive Industry Tabs */}
                <div
                    className="mt-10 flex flex-wrap justify-center gap-2"
                    role="tablist"
                    aria-label={t.industries_kicker}
                >
                    {items.map((it, idx) => {
                        const isActive = idx === activeIdx;
                        return (
                            <button
                                key={it.title}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setActiveIdx(idx)}
                                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition ${
                                    isActive
                                        ? "bg-techno-dark text-white shadow-sm"
                                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
                                }`}
                            >
                                {it.title}
                            </button>
                        );
                    })}
                </div>

                {/* Active Industry Panel */}
                {current && (
                    <div
                        role="tabpanel"
                        className="mt-10 rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-10"
                    >
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-6 border-b border-slate-200/80">
                            <div>
                                <span className="text-[11px] tracking-[0.22em] text-techno-dark uppercase font-medium">
                                    {t.industries_item_kicker} 0{activeIdx + 1}
                                </span>
                                <h3 className="mt-1 text-2xl font-semibold text-slate-900">
                                    {current.title}
                                </h3>
                            </div>
                        </div>

                        <div className="mt-8 grid md:grid-cols-3 gap-6">
                            <div className="rounded-xl border border-slate-200/80 bg-white p-6">
                                <p className="text-xs tracking-[0.2em] text-rose-600/80 font-semibold uppercase">
                                    {t.industries_pains_label}
                                </p>
                                <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                                    {current.pains}
                                </p>
                            </div>

                            <div className="rounded-xl border border-slate-200/80 bg-white p-6">
                                <p className="text-xs tracking-[0.2em] text-slate-500 font-semibold uppercase">
                                    {t.industries_fix_label}
                                </p>
                                <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                                    {current.fix}
                                </p>
                            </div>

                            <div className="rounded-xl border border-techno-dark/25 bg-techno-dark/[0.05] p-6">
                                <p className="text-xs tracking-[0.2em] text-techno-dark font-semibold uppercase">
                                    {t.industries_result_label}
                                </p>
                                <p className="mt-3 text-sm text-slate-800 font-medium leading-relaxed">
                                    {current.result}
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                <p className="mt-8 text-center text-sm text-slate-500">
                    {t.industries_note}
                </p>
            </div>
        </section>
    );
}
