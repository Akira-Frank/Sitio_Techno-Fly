import { useContext } from "react";
import { LanguageContext } from "../../context/LanguageContext";

export default function ProblemOverview() {
    const { t } = useContext(LanguageContext);

    return (
        <section id="problema" className="py-24 bg-white border-b border-slate-200/70">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                    {/* Left: Narrative & Symptoms */}
                    <div className="lg:col-span-6">
                        <p className="text-xs tracking-[0.22em] text-techno-dark font-medium">
                            {t.exec_kicker}
                        </p>

                        <h2 className="mt-4 text-3xl md:text-4xl font-semibold text-primary leading-tight">
                            {t.context_title}
                        </h2>

                        <p className="mt-5 text-slate-600 leading-relaxed">
                            {t.exec_text}
                        </p>

                        <blockquote className="mt-6 border-l-2 border-techno-dark pl-4 text-sm font-medium text-slate-800 italic">
                            “{t.exec_quote1}”
                        </blockquote>

                        <div className="mt-8">
                            <p className="text-xs tracking-[0.2em] text-slate-400 uppercase mb-4">
                                {t.problems_kicker}
                            </p>
                            <ul className="grid sm:grid-cols-2 gap-3">
                                {t.problems_items.map((item) => (
                                    <li
                                        key={item}
                                        className="flex items-start gap-2.5 text-sm text-slate-700"
                                    >
                                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-techno-dark shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right: Architectural Comparison SVG Diagram */}
                    <div className="lg:col-span-6">
                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6 sm:p-8 space-y-6">
                            {/* Before: Fragmented */}
                            <div className="rounded-xl border border-slate-200 bg-white p-5">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-[10px] tracking-[0.2em] text-slate-400 uppercase">
                                            {t.diagram_before_label}
                                        </p>
                                        <p className="text-sm font-semibold text-slate-800">
                                            {t.diagram_before_title}
                                        </p>
                                    </div>
                                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-600 border border-rose-200/60 font-medium">
                                        Silos
                                    </span>
                                </div>

                                <svg viewBox="0 0 420 96" className="w-full h-auto" role="img" aria-label={t.diagram_before_title}>
                                    {/* Disconnected dashed messy lines */}
                                    <path d="M90 30 Q145 5 180 42" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
                                    <path d="M90 66 Q160 88 235 66" fill="none" stroke="#FDA4AF" strokeWidth="1.5" strokeDasharray="4 4" />
                                    <path d="M230 30 L325 60" fill="none" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
                                    <path d="M235 66 L325 30" fill="none" stroke="#FDA4AF" strokeWidth="1.5" strokeDasharray="4 4" />

                                    {/* Nodes */}
                                    <rect x="12" y="14" width="78" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
                                    <text x="51" y="33" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">ERP</text>

                                    <rect x="12" y="54" width="78" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
                                    <text x="51" y="73" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">POS / Web</text>

                                    <rect x="165" y="12" width="84" height="30" rx="6" fill="#FFF1F2" stroke="#FDA4AF" />
                                    <text x="207" y="31" textAnchor="middle" fontSize="11" fontWeight="600" fill="#BE123C">Excel</text>

                                    <rect x="165" y="54" width="84" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
                                    <text x="207" y="73" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">WMS</text>

                                    <rect x="325" y="14" width="82" height="30" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
                                    <text x="366" y="33" textAnchor="middle" fontSize="10" fontWeight="600" fill="#64748B">Reportes?</text>

                                    <rect x="325" y="54" width="82" height="30" rx="6" fill="#FFF1F2" stroke="#FDA4AF" />
                                    <text x="366" y="73" textAnchor="middle" fontSize="10" fontWeight="600" fill="#BE123C">Manual</text>
                                </svg>
                                <p className="mt-2 text-xs text-slate-500">{t.diagram_before_sub}</p>
                            </div>

                            {/* After: Integrated Architecture */}
                            <div className="rounded-xl border border-techno-dark/25 bg-slate-950 p-5 text-white shadow-lg">
                                <div className="flex items-center justify-between mb-4">
                                    <div>
                                        <p className="text-[10px] tracking-[0.2em] text-techno-light uppercase">
                                            {t.diagram_after_label}
                                        </p>
                                        <p className="text-sm font-semibold text-white">
                                            {t.diagram_after_title}
                                        </p>
                                    </div>
                                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-techno-dark/40 text-techno-light border border-techno-light/30 font-medium">
                                        Control
                                    </span>
                                </div>

                                <svg viewBox="0 0 420 104" className="w-full h-auto" role="img" aria-label={t.diagram_after_title}>
                                    {/* Clean connectors */}
                                    <line x1="92" y1="22" x2="146" y2="52" stroke="#72BBA4" strokeWidth="1.5" opacity="0.7" />
                                    <line x1="92" y1="52" x2="146" y2="52" stroke="#72BBA4" strokeWidth="1.5" opacity="0.7" />
                                    <line x1="92" y1="82" x2="146" y2="52" stroke="#72BBA4" strokeWidth="1.5" opacity="0.7" />
                                    <line x1="274" y1="52" x2="322" y2="30" stroke="#72BBA4" strokeWidth="1.5" opacity="0.85" />
                                    <line x1="274" y1="52" x2="322" y2="74" stroke="#72BBA4" strokeWidth="1.5" opacity="0.85" />

                                    {/* Left operational systems */}
                                    <rect x="12" y="10" width="80" height="24" rx="5" fill="#1E293B" stroke="#334155" />
                                    <text x="52" y="26" textAnchor="middle" fontSize="10" fontWeight="600" fill="#E2E8F0">ERP</text>

                                    <rect x="12" y="40" width="80" height="24" rx="5" fill="#1E293B" stroke="#334155" />
                                    <text x="52" y="56" textAnchor="middle" fontSize="10" fontWeight="600" fill="#E2E8F0">WMS / MES</text>

                                    <rect x="12" y="70" width="80" height="24" rx="5" fill="#1E293B" stroke="#334155" />
                                    <text x="52" y="86" textAnchor="middle" fontSize="10" fontWeight="600" fill="#E2E8F0">POS / Web</text>

                                    {/* Center core architecture */}
                                    <rect x="146" y="22" width="128" height="60" rx="10" fill="#0F5A59" stroke="#72BBA4" strokeWidth="1.5" />
                                    <text x="210" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">Core Architecture</text>
                                    <text x="210" y="64" textAnchor="middle" fontSize="9.5" fill="#CCFBF1">Events • Contracts • Data</text>

                                    {/* Right intelligence & visibility */}
                                    <rect x="322" y="14" width="86" height="32" rx="6" fill="#0F172A" stroke="#72BBA4" strokeWidth="1" />
                                    <text x="365" y="34" textAnchor="middle" fontSize="10" fontWeight="600" fill="#72BBA4">Traceability</text>

                                    <rect x="322" y="58" width="86" height="32" rx="6" fill="#0F172A" stroke="#72BBA4" strokeWidth="1" />
                                    <text x="365" y="78" textAnchor="middle" fontSize="10" fontWeight="600" fill="#72BBA4">Analytics / AI</text>
                                </svg>
                                <p className="mt-2 text-xs text-slate-400">{t.diagram_after_sub}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
