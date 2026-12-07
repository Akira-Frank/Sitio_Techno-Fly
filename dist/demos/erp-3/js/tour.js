(function () {
    const STEPS = [
        {
            view: "piso",
            target: null,
            badge: "PASO 1 DE 6",
            title: "Bienvenido a TECHNO-FLY FORJA",
            text: "En 1 minuto verás cómo conectar piso de producción (MES), calidad, trazabilidad de lote y ERP en tiempo real sin depender de Excel."
        },
        {
            view: "piso",
            target: "#panelOperador",
            badge: "PASO 2 DE 6",
            title: "Tablet del Operador sincronizada",
            text: "Prueba registrar producción OK, reportar scrap o un paro desde la terminal oscura de la derecha: el OEE, las líneas y el bus de eventos reaccionan al instante."
        },
        {
            view: "piso",
            target: "#btnSimularAnomalia",
            badge: "PASO 3 DE 6",
            title: "Detección predictiva de anomalías",
            text: "Haz clic en «▶ Simular anomalía en línea» para disparar un pico de merma y observar cómo la arquitectura alerta antes de perder el lote completo."
        },
        {
            view: "trazabilidad",
            target: "#lotChain",
            badge: "PASO 4 DE 6",
            title: "Trazabilidad de lote de punta a punta",
            text: "Selecciona cualquier lote terminado para rastrear su proveedor de materia prima, parámetros de máquina, dictamen de calidad y orden de embarque."
        },
        {
            view: "calidad",
            target: "#view-calidad",
            badge: "PASO 5 DE 6",
            title: "Calidad, paros y Pareto",
            text: "Resuelve alertas de calidad o paros de línea en 1 clic con auditoría automática y revisa el Pareto de causas para atacar los cuellos de botella reales."
        },
        {
            view: "eventos",
            target: "#eventStream",
            badge: "PASO 6 DE 6",
            title: "Arquitectura orientada a eventos",
            text: "Cada acción en planta genera un evento estructurado e inmutable entre PLC/MES, Calidad y ERP. Así se elimina la captura doble y los reportes tardíos."
        }
    ];

    let currentStep = 0;
    let isOpen = false;
    let highlightedEl = null;

    function clearHighlight() {
        if (highlightedEl) {
            highlightedEl.classList.remove("tour-highlight");
            highlightedEl = null;
        }
    }

    function switchView(viewName) {
        if (!viewName) return;
        const tabBtn = document.querySelector(`.nav-tab[data-view="${viewName}"]`);
        if (tabBtn && !tabBtn.classList.contains("active")) {
            tabBtn.click();
        }
    }

    function applyHighlight(selector) {
        clearHighlight();
        if (!selector) return;
        const el = document.querySelector(selector);
        if (el) {
            highlightedEl = el;
            el.classList.add("tour-highlight");
        }
    }

    function ensureCard() {
        let card = document.getElementById("forjaTourCard");
        if (card) return card;

        card = document.createElement("aside");
        card.id = "forjaTourCard";
        card.setAttribute("role", "dialog");
        card.setAttribute("aria-label", "Recorrido guiado FORJA");
        card.className =
            "fixed right-3 bottom-3 sm:right-6 sm:bottom-6 w-[calc(100%-1.5rem)] sm:w-[390px] bg-white rounded-2xl shadow-2xl border border-slate-200 border-t-4 border-t-[#0F5A59] z-[9998] hidden overflow-hidden";

        card.innerHTML = `
            <div class="p-5">
                <div class="flex items-center justify-between gap-2 mb-2">
                    <span id="forjaTourBadge" class="text-[11px] font-bold tracking-wider text-[#0F5A59] uppercase"></span>
                    <button id="forjaTourClose" type="button" class="text-slate-400 hover:text-slate-700 text-sm font-bold px-1.5 py-0.5 rounded" aria-label="Cerrar recorrido">✕</button>
                </div>
                <h3 id="forjaTourTitle" class="text-base font-extrabold text-slate-900"></h3>
                <p id="forjaTourText" class="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed"></p>
            </div>
            <div class="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <button id="forjaTourSkip" type="button" class="text-xs font-medium text-slate-500 hover:text-slate-800 transition">
                    Omitir
                </button>
                <div id="forjaTourDots" class="flex items-center gap-1.5"></div>
                <div class="flex items-center gap-2">
                    <button id="forjaTourPrev" type="button" class="text-xs font-semibold text-slate-600 hover:text-slate-900 px-2 py-1.5 rounded-lg hover:bg-slate-200/70 transition">
                        Atrás
                    </button>
                    <button id="forjaTourNext" type="button" class="text-xs font-semibold bg-[#0F5A59] hover:bg-[#147A78] text-white px-3.5 py-1.5 rounded-lg shadow-sm transition">
                        Siguiente
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(card);

        card.querySelector("#forjaTourClose").addEventListener("click", closeTour);
        card.querySelector("#forjaTourSkip").addEventListener("click", closeTour);
        card.querySelector("#forjaTourPrev").addEventListener("click", () => {
            if (currentStep > 0) {
                currentStep -= 1;
                renderStep();
            }
        });
        card.querySelector("#forjaTourNext").addEventListener("click", () => {
            if (currentStep >= STEPS.length - 1) {
                closeTour();
            } else {
                currentStep += 1;
                renderStep();
            }
        });

        return card;
    }

    function renderStep() {
        const card = ensureCard();
        const step = STEPS[currentStep];

        switchView(step.view);
        setTimeout(() => applyHighlight(step.target), 120);

        card.querySelector("#forjaTourBadge").textContent = step.badge;
        card.querySelector("#forjaTourTitle").textContent = step.title;
        card.querySelector("#forjaTourText").textContent = step.text;

        const prevBtn = card.querySelector("#forjaTourPrev");
        prevBtn.style.display = currentStep === 0 ? "none" : "inline-flex";

        const nextBtn = card.querySelector("#forjaTourNext");
        nextBtn.textContent = currentStep === STEPS.length - 1 ? "Terminar" : "Siguiente";

        const dotsEl = card.querySelector("#forjaTourDots");
        dotsEl.innerHTML = STEPS.map((_, idx) => {
            const active = idx === currentStep;
            return `<span class="inline-block h-1.5 rounded-full transition-all ${
                active ? "w-4 bg-[#0F5A59]" : "w-1.5 bg-slate-300"
            }"></span>`;
        }).join("");
    }

    function openTour(startAt = 0) {
        const card = ensureCard();
        currentStep = startAt;
        isOpen = true;
        card.classList.remove("hidden");
        renderStep();
    }

    function closeTour() {
        const card = document.getElementById("forjaTourCard");
        if (card) card.classList.add("hidden");
        isOpen = false;
        clearHighlight();
    }

    document.addEventListener("keydown", (e) => {
        if (!isOpen) return;
        if (e.key === "Escape") closeTour();
    });

    document.addEventListener("DOMContentLoaded", () => {
        const btnTrigger = document.getElementById("btnVerTour");
        if (btnTrigger) {
            btnTrigger.addEventListener("click", () => openTour(0));
        }

        const btnReset = document.getElementById("btnResetDemo");
        if (btnReset) {
            btnReset.addEventListener("click", () => {
                setTimeout(() => openTour(0), 150);
            });
        }

        setTimeout(() => openTour(0), 450);
    });
})();
