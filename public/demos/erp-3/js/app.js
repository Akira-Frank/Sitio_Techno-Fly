(function () {
    let state = cloneInitial();
    let currentPlant = "TODAS";
    let activeLotId = state.lots[0].id;
    let oeeChart = null;
    let parosChart = null;

    function cloneInitial() {
        return JSON.parse(JSON.stringify(window.FORJA_INITIAL_DATA));
    }

    function nowTime() {
        const d = new Date();
        return d.toTimeString().slice(0, 8);
    }

    function showToast(msg, tone = "info") {
        const container = document.getElementById("toastContainer");
        if (!container) return;
        const colors = {
            info: "bg-slate-900 text-white border-slate-700",
            success: "bg-[#0F5A59] text-white border-[#72BBA4]/40",
            warn: "bg-amber-600 text-white border-amber-400",
            danger: "bg-rose-600 text-white border-rose-400"
        };
        const el = document.createElement("div");
        el.className = `toast-item px-4 py-2.5 rounded-xl border shadow-lg text-xs font-medium max-w-xs ${colors[tone] || colors.info}`;
        el.textContent = msg;
        container.appendChild(el);
        setTimeout(() => el.remove(), 3400);
    }

    function pushEvent(source, type, payload) {
        const ev = { time: nowTime(), source, type, payload };
        state.events.unshift(ev);
        if (state.events.length > 30) state.events.pop();
        const opLast = document.getElementById("opLastEvent");
        if (opLast) {
            opLast.textContent = `[${ev.time}] ${source} · ${type} → ${payload}`;
        }
    }

    function getFilteredLines() {
        if (currentPlant === "TODAS") return state.lines;
        return state.lines.filter((l) => l.plant === currentPlant);
    }

    function getFilteredAlerts() {
        if (currentPlant === "TODAS") return state.alerts;
        return state.alerts.filter((a) => a.plant === currentPlant);
    }

    function lineOee(line) {
        return Number(((line.availability * line.performance * line.quality) / 10000).toFixed(1));
    }

    function statusMeta(status) {
        switch (status) {
            case "OPERANDO":
                return { label: "Operando", cls: "bg-emerald-50 text-emerald-700 border-emerald-200" };
            case "ALERTA_SCRAP":
                return { label: "Alerta Scrap", cls: "bg-amber-50 text-amber-700 border-amber-200" };
            case "PARO":
                return { label: "Paro de Línea", cls: "bg-rose-50 text-rose-700 border-rose-200" };
            default:
                return { label: "Cambio Formato", cls: "bg-slate-100 text-slate-700 border-slate-200" };
        }
    }

    function renderKPIs() {
        const lines = getFilteredLines();
        const avgAvail = lines.reduce((s, l) => s + l.availability, 0) / lines.length;
        const avgPerf = lines.reduce((s, l) => s + l.performance, 0) / lines.length;
        const avgQual = lines.reduce((s, l) => s + l.quality, 0) / lines.length;
        const oee = (avgAvail * avgPerf * avgQual) / 10000;

        const totalProd = lines.reduce((s, l) => s + l.produced, 0);
        const totalTarget = lines.reduce((s, l) => s + l.target, 0);
        const totalScrap = lines.reduce((s, l) => s + l.scrap, 0);
        const scrapPct = totalProd > 0 ? (totalScrap / (totalProd + totalScrap)) * 100 : 0;
        const activeCount = lines.filter((l) => l.status === "OPERANDO").length;

        document.getElementById("kpiOee").textContent = `${oee.toFixed(1)}%`;
        document.getElementById("kpiDisponibilidad").textContent = `${avgAvail.toFixed(1)}%`;
        document.getElementById("kpiLineasActivas").textContent = `${activeCount} de ${lines.length} líneas operando`;
        document.getElementById("kpiProduccion").textContent = totalProd.toLocaleString("es-MX");
        document.getElementById("kpiMeta").textContent = `de ${totalTarget.toLocaleString("es-MX")} pzas meta`;
        document.getElementById("kpiScrap").textContent = `${scrapPct.toFixed(2)}%`;
        document.getElementById("kpiScrapPzas").textContent = `${totalScrap} piezas rechazadas`;

        const openAlerts = state.alerts.filter((a) => a.status === "ABIERTA").length;
        const badge = document.getElementById("badgeAlertasNav");
        if (badge) {
            badge.textContent = openAlerts;
            badge.style.display = openAlerts > 0 ? "inline-block" : "none";
        }
    }

    function renderLines() {
        const grid = document.getElementById("linesGrid");
        const lines = getFilteredLines();
        grid.innerHTML = lines
            .map((line) => {
                const st = statusMeta(line.status);
                const pct = Math.min(100, Math.round((line.produced / line.target) * 100));
                const oee = lineOee(line);
                return `
                    <article class="bg-white rounded-xl border border-slate-200 p-4 shadow-xs">
                        <div class="flex items-start justify-between gap-2">
                            <div>
                                <p class="text-[11px] font-semibold text-slate-400 uppercase">${line.plantLabel}</p>
                                <h3 class="text-sm font-bold text-slate-900 mt-0.5">${line.name}</h3>
                            </div>
                            <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${st.cls}">
                                ${st.label}
                            </span>
                        </div>

                        <div class="mt-3 grid grid-cols-3 gap-2 text-center bg-slate-50 rounded-lg p-2 border border-slate-100">
                            <div>
                                <p class="text-[10px] text-slate-400 uppercase">OEE</p>
                                <p class="text-sm font-extrabold text-[#0F5A59]">${oee}%</p>
                            </div>
                            <div>
                                <p class="text-[10px] text-slate-400 uppercase">Lote</p>
                                <p class="text-[11px] font-mono font-semibold text-slate-700 mt-0.5">${line.lot}</p>
                            </div>
                            <div>
                                <p class="text-[10px] text-slate-400 uppercase">Scrap</p>
                                <p class="text-sm font-bold ${line.scrap > 30 ? "text-rose-600" : "text-slate-700"}">${line.scrap}</p>
                            </div>
                        </div>

                        <div class="mt-3">
                            <div class="flex justify-between text-xs text-slate-600 mb-1">
                                <span>Avance: <strong>${line.produced.toLocaleString("es-MX")}</strong> / ${line.target.toLocaleString("es-MX")}</span>
                                <span class="font-semibold">${pct}%</span>
                            </div>
                            <div class="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div class="h-full bg-[#0F5A59] rounded-full transition-all duration-300" style="width:${pct}%"></div>
                            </div>
                        </div>

                        <div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                            <span>SKU: <strong class="text-slate-700">${line.sku}</strong></span>
                            <span>Op: ${line.operator}</span>
                        </div>
                    </article>
                `;
            })
            .join("");

        // Sync operator selector
        const sel = document.getElementById("opSelectLinea");
        const prev = sel.value;
        sel.innerHTML = state.lines
            .map((l) => `<option value="${l.id}">${l.id} — ${l.sku} (${l.plant})</option>`)
            .join("");
        if (prev && state.lines.some((l) => l.id === prev)) sel.value = prev;
    }

    function renderCharts() {
        const lines = getFilteredLines();
        const ctxOee = document.getElementById("chartOee");
        if (ctxOee) {
            const labels = lines.map((l) => l.id);
            const data = lines.map((l) => lineOee(l));
            if (oeeChart) oeeChart.destroy();
            oeeChart = new Chart(ctxOee, {
                type: "bar",
                data: {
                    labels,
                    datasets: [
                        {
                            label: "OEE (%)",
                            data,
                            backgroundColor: data.map((v) => (v >= 80 ? "#0F5A59" : v >= 70 ? "#f59e0b" : "#e11d48")),
                            borderRadius: 8
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: { beginAtZero: true, max: 100, ticks: { callback: (v) => v + "%" } }
                    }
                }
            });
        }

        const ctxParos = document.getElementById("chartParos");
        if (ctxParos) {
            if (parosChart) parosChart.destroy();
            parosChart = new Chart(ctxParos, {
                type: "bar",
                data: {
                    labels: state.stoppageCauses.map((c) => c.label),
                    datasets: [
                        {
                            label: "Minutos de paro",
                            data: state.stoppageCauses.map((c) => c.minutes),
                            backgroundColor: "#0F5A59",
                            borderRadius: 6
                        }
                    ]
                },
                options: {
                    indexAxis: "y",
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } }
                }
            });
        }
    }

    function renderTraceability() {
        const btnWrap = document.getElementById("lotButtons");
        btnWrap.innerHTML = state.lots
            .map((lot) => {
                const active = lot.id === activeLotId;
                return `
                    <button data-lot="${lot.id}" class="lot-btn px-3.5 py-2 rounded-lg text-xs font-semibold border transition ${
                        active
                            ? "bg-[#0F5A59] text-white border-[#0F5A59]"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }">
                        ${lot.id}
                    </button>
                `;
            })
            .join("");

        btnWrap.querySelectorAll(".lot-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                activeLotId = btn.dataset.lot;
                renderTraceability();
            });
        });

        const lot = state.lots.find((l) => l.id === activeLotId) || state.lots[0];
        const statusCls =
            lot.status === "EN_CUARENTENA"
                ? "bg-rose-100 text-rose-700"
                : lot.status === "EMBARCADO"
                ? "bg-blue-100 text-blue-700"
                : "bg-emerald-100 text-emerald-700";

        document.getElementById("lotDetailHeader").innerHTML = `
            <div>
                <p class="text-xs text-slate-500">Lote seleccionado</p>
                <p class="text-lg font-extrabold text-slate-900 font-mono">${lot.id} <span class="text-sm font-sans font-medium text-slate-500">• ${lot.sku}</span></p>
            </div>
            <div class="flex items-center gap-3">
                <span class="text-xs font-semibold text-slate-700 bg-white px-3 py-1 rounded-lg border border-slate-200">${lot.qty}</span>
                <span class="text-xs font-bold px-3 py-1 rounded-full ${statusCls}">${lot.status.replace("_", " ")}</span>
            </div>
        `;

        const stages = [
            {
                step: "01 • MATERIA PRIMA",
                title: lot.rawMaterial.code,
                lines: [lot.rawMaterial.supplier, `Certificado: ${lot.rawMaterial.cert}`, `Recepción: ${lot.rawMaterial.received}`]
            },
            {
                step: "02 • PRODUCCIÓN (MES)",
                title: lot.production.line,
                lines: [lot.production.shift, `Orden: ${lot.production.order}`, lot.production.temp]
            },
            {
                step: "03 • CALIDAD & INSPECCIÓN",
                title: lot.quality.result,
                lines: [lot.quality.inspector, lot.quality.defectRate, `Registro: ${lot.quality.timestamp}`]
            },
            {
                step: "04 • EMBARQUE (ERP/WMS)",
                title: lot.shipment.order,
                lines: [lot.shipment.customer, lot.shipment.dock, `Estatus: ${lot.shipment.eta}`]
            }
        ];

        document.getElementById("lotChain").innerHTML = stages
            .map(
                (st) => `
                <div class="rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between">
                    <div>
                        <p class="text-[10px] font-bold tracking-wider text-[#0F5A59] uppercase">${st.step}</p>
                        <h4 class="mt-2 text-sm font-bold text-slate-900">${st.title}</h4>
                        <ul class="mt-3 space-y-1.5 text-xs text-slate-600">
                            ${st.lines.map((x) => `<li>• ${x}</li>`).join("")}
                        </ul>
                    </div>
                </div>
            `
            )
            .join("");
    }

    function renderAlerts() {
        const list = document.getElementById("alertsList");
        const alerts = getFilteredAlerts();
        list.innerHTML = alerts
            .map((a) => {
                const isOpen = a.status === "ABIERTA";
                const sevCls =
                    a.severity === "ALTA"
                        ? "bg-rose-100 text-rose-700"
                        : a.severity === "MEDIA"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-slate-100 text-slate-600";
                return `
                    <div class="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${sevCls}">${a.severity}</span>
                                <span class="text-xs font-mono text-slate-500">${a.id} · ${a.line} · ${a.time}</span>
                                <span class="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">${a.type}</span>
                            </div>
                            <p class="mt-1.5 text-sm font-bold text-slate-900">${a.title}</p>
                            <p class="mt-0.5 text-xs text-slate-600">${a.detail}</p>
                        </div>
                        <div class="shrink-0">
                            ${
                                isOpen
                                    ? `<button data-resolve="${a.id}" class="btn-resolve text-xs font-semibold bg-[#0F5A59] hover:bg-[#147A78] text-white px-3 py-1.5 rounded-lg transition">Resolver</button>`
                                    : `<span class="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">✓ Resuelta</span>`
                            }
                        </div>
                    </div>
                `;
            })
            .join("");

        list.querySelectorAll(".btn-resolve").forEach((btn) => {
            btn.addEventListener("click", () => {
                const alert = state.alerts.find((x) => x.id === btn.dataset.resolve);
                if (!alert) return;
                alert.status = "RESUELTA";
                const line = state.lines.find((l) => l.id === alert.line);
                if (line && line.status !== "OPERANDO") {
                    line.status = "OPERANDO";
                    line.availability = Math.min(97, Number((line.availability + 4).toFixed(1)));
                }
                pushEvent("CALIDAD", "ALERT_RESOLVED", `${alert.id} cerrada en ${alert.line} — línea liberada`);
                showToast(`Alerta ${alert.id} resuelta y registrada en auditoría`, "success");
                renderAll();
            });
        });
    }

    function renderEvents() {
        const el = document.getElementById("eventStream");
        el.innerHTML = state.events
            .map(
                (ev) => `
                <div class="flex flex-wrap items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-lg px-3.5 py-2.5">
                    <span class="text-slate-500">[${ev.time}]</span>
                    <span class="px-2 py-0.5 rounded bg-[#0F5A59]/30 text-[#72BBA4] font-semibold">${ev.source}</span>
                    <span class="text-amber-300 font-semibold">${ev.type}</span>
                    <span class="text-slate-200">${ev.payload}</span>
                </div>
            `
            )
            .join("");
    }

    function renderAll() {
        renderKPIs();
        renderLines();
        renderCharts();
        renderTraceability();
        renderAlerts();
        renderEvents();
    }

    function bindEvents() {
        // Tabs
        document.querySelectorAll(".nav-tab").forEach((tab) => {
            tab.addEventListener("click", () => {
                const view = tab.dataset.view;
                document.querySelectorAll(".nav-tab").forEach((t) => t.classList.remove("active"));
                tab.classList.add("active");
                document.querySelectorAll(".view-panel").forEach((p) => p.classList.remove("active"));
                const target = document.getElementById(`view-${view}`);
                if (target) target.classList.add("active");
                if (view === "piso" || view === "calidad") renderCharts();
            });
        });

        // Plant filter
        document.getElementById("selectPlanta").addEventListener("change", (e) => {
            currentPlant = e.target.value;
            renderAll();
        });

        // Simular anomalía en línea
        document.getElementById("btnSimularAnomalia").addEventListener("click", () => {
            const candidates = getFilteredLines();
            const target = candidates.find((l) => l.status === "OPERANDO") || candidates[0];
            if (!target) return;
            target.status = "ALERTA_SCRAP";
            target.scrap += 19;
            target.quality = Math.max(85, Number((target.quality - 2.4).toFixed(1)));
            target.availability = Math.max(72, Number((target.availability - 3.1).toFixed(1)));

            const newId = `INC-${304 + state.alerts.length}`;
            state.alerts.unshift({
                id: newId,
                time: nowTime().slice(0, 5),
                line: target.id,
                plant: target.plant,
                type: "CALIDAD",
                severity: "ALTA",
                title: `Pico predictivo de scrap detectado en ${target.id} (${target.sku})`,
                detail: `Aumento anómalo (+19 pzas) en lote ${target.lot}. Alerta enviada a Calidad y Mantenimiento.`,
                status: "ABIERTA"
            });
            state.stoppageCauses[1].minutes += 9;

            pushEvent("IA-PREDICTIVA", "ANOMALY_DETECTED", `${target.id} scrap +19 pzas • alerta ${newId} generada`);
            showToast(`Anomalía detectada en ${target.id} (${target.sku}) — OEE recalculado`, "warn");
            renderAll();
        });

        // Tablet del Operador
        document.getElementById("opBtnOk").addEventListener("click", () => {
            const id = document.getElementById("opSelectLinea").value;
            const line = state.lines.find((l) => l.id === id);
            if (!line) return;
            line.produced += 45;
            line.status = "OPERANDO";
            line.performance = Math.min(99, Number((line.performance + 0.8).toFixed(1)));
            pushEvent("TABLET-OP", "PRODUCTION_OK", `${line.id} +45 pzas OK (${line.lot})`);
            showToast(`${line.id}: +45 piezas registradas en MES`, "success");
            renderAll();
        });

        document.getElementById("opBtnScrap").addEventListener("click", () => {
            const id = document.getElementById("opSelectLinea").value;
            const line = state.lines.find((l) => l.id === id);
            if (!line) return;
            line.scrap += 12;
            line.status = "ALERTA_SCRAP";
            line.quality = Math.max(84, Number((line.quality - 1.5).toFixed(1)));
            pushEvent("TABLET-OP", "SCRAP_REPORTED", `${line.id} +12 pzas scrap en ${line.lot}`);
            showToast(`${line.id}: Desviación de scrap reportada`, "warn");
            renderAll();
        });

        document.getElementById("opBtnParo").addEventListener("click", () => {
            const id = document.getElementById("opSelectLinea").value;
            const line = state.lines.find((l) => l.id === id);
            if (!line) return;
            line.status = "PARO";
            line.availability = Math.max(65, Number((line.availability - 6.5).toFixed(1)));
            state.stoppageCauses[3].minutes += 12;
            pushEvent("TABLET-OP", "LINE_STOPPED", `${line.id} detenida por operador (${line.operator})`);
            showToast(`Paro registrado en ${line.id} — notificación enviada`, "danger");
            renderAll();
        });

        document.getElementById("opBtnReanudar").addEventListener("click", () => {
            const id = document.getElementById("opSelectLinea").value;
            const line = state.lines.find((l) => l.id === id);
            if (!line) return;
            line.status = "OPERANDO";
            line.availability = Math.min(97, Number((line.availability + 3.5).toFixed(1)));
            pushEvent("TABLET-OP", "LINE_RESUMED", `${line.id} liberada y operando normalmente`);
            showToast(`${line.id} reanudada correctamente`, "success");
            renderAll();
        });

        // Export CSV
        document.getElementById("btnExportCsv").addEventListener("click", () => {
            const rows = [["Linea", "Planta", "Estatus", "Orden", "SKU", "Lote", "Producido", "Meta", "Scrap", "OEE_%"]];
            getFilteredLines().forEach((l) => {
                rows.push([l.id, l.plantLabel, l.status, l.order, l.sku, l.lot, l.produced, l.target, l.scrap, lineOee(l)]);
            });
            const csv = rows.map((r) => r.join(",")).join("\n");
            const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = "forja-oee-produccion.csv";
            a.click();
            URL.revokeObjectURL(url);
            showToast("Reporte CSV descargado", "info");
        });

        // Reiniciar datos
        document.getElementById("btnResetDemo").addEventListener("click", () => {
            state = cloneInitial();
            currentPlant = "TODAS";
            activeLotId = state.lots[0].id;
            document.getElementById("selectPlanta").value = "TODAS";
            const opLast = document.getElementById("opLastEvent");
            if (opLast) opLast.textContent = "Datos reiniciados al estado inicial.";
            renderAll();
            showToast("Datos de demostración reiniciados", "info");
        });
    }

    document.addEventListener("DOMContentLoaded", () => {
        bindEvents();
        renderAll();
    });
})();
