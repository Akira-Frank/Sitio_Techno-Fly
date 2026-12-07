(function () {
    const STORAGE_KEY = "reno-demo-tour-visto";

    const STEPS = [
        {
            view: "indicadores",
            target: null,
            badge: "PASO 1 DE 7",
            title: "Bienvenido a TECHNO-FLY RENO",
            text: "En 1 minuto verás cómo operar una torre de control logística multi-sede con trazabilidad en tiempo real. Todos los datos son simulados en tu navegador."
        },
        {
            view: "indicadores",
            target: "#selectSede",
            badge: "PASO 2 DE 7",
            title: "Filtros por sede, periodo y Excel",
            text: "Cambia entre Nacional, Hub Monterrey, Hub Guadalajara o CDMX, ajusta el periodo (Día/Semana/Mes) y descarga reportes reales en formato Excel (.xlsx)."
        },
        {
            view: "indicadores",
            target: "#view-indicadores",
            badge: "PASO 3 DE 7",
            title: "Reportes e indicadores SLA",
            text: "Monitorea entregas completadas, cumplimiento SLA en primer intento, incidencias activas y desempeño operativo sin depender de hojas manuales."
        },
        {
            view: "rutas",
            target: "#btnSimularAvance",
            badge: "PASO 4 DE 7",
            title: "Seguimiento de rutas en vivo",
            text: "Visualiza las unidades y entregas sobre el mapa interactivo. Prueba el botón «▶ Simular entrega en vivo» para ver cómo se actualizan KPIs y rutas al instante."
        },
        {
            view: "rutas",
            target: "#appChofer",
            badge: "PASO 5 DE 7",
            title: "App del Chofer conectada",
            text: "El celular de la izquierda simula la app del operador. Confirma una entrega o reporta un cliente ausente y verás cómo el mapa, los KPIs, las incidencias y el portal cliente se actualizan al instante."
        },
        {
            view: "incidencias",
            target: "#view-incidencias",
            badge: "PASO 6 DE 7",
            title: "Gestión de incidencias",
            text: "Detecta desviaciones, direcciones incorrectas o entregas fallidas con seguimiento estructurado para reducir segundos intentos y merma operativa."
        },
        {
            view: "portal",
            target: "#view-portal",
            badge: "PASO 7 DE 7",
            title: "Portal Cliente con evidencia",
            text: "Ofrece a tus clientes visibilidad directa de sus entregas exitosas, evidencia fotográfica geolocalizada y estatus de reintentos sin llamadas manuales."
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
        let card = document.getElementById("renoTourCard");
        if (card) return card;

        card = document.createElement("aside");
        card.id = "renoTourCard";
        card.setAttribute("role", "dialog");
        card.setAttribute("aria-label", "Recorrido guiado RENO");
        card.className =
            "fixed right-3 bottom-3 sm:right-6 sm:bottom-6 w-[calc(100%-1.5rem)] sm:w-[390px] bg-white rounded-2xl shadow-2xl border border-slate-200 border-t-4 border-t-orange-500 z-[9998] hidden overflow-hidden";

        card.innerHTML = `
            <div class="p-5">
                <div class="flex items-center justify-between gap-2 mb-2">
                    <span id="tourBadge" class="text-[11px] font-bold tracking-wider text-orange-600 uppercase"></span>
                    <button id="tourBtnClose" type="button" class="text-slate-400 hover:text-slate-700 text-sm font-bold px-1.5 py-0.5 rounded" aria-label="Cerrar recorrido">✕</button>
                </div>
                <h3 id="tourTitle" class="text-base font-extrabold text-slate-900"></h3>
                <p id="tourText" class="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed"></p>
            </div>
            <div class="px-5 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                <button id="tourBtnSkip" type="button" class="text-xs font-medium text-slate-500 hover:text-slate-800 transition">
                    Omitir
                </button>
                <div id="tourDots" class="flex items-center gap-1.5"></div>
                <div class="flex items-center gap-2">
                    <button id="tourBtnPrev" type="button" class="text-xs font-semibold text-slate-600 hover:text-slate-900 px-2 py-1.5 rounded-lg hover:bg-slate-200/70 transition">
                        Atrás
                    </button>
                    <button id="tourBtnNext" type="button" class="text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white px-3.5 py-1.5 rounded-lg shadow-sm transition">
                        Siguiente
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(card);

        card.querySelector("#tourBtnClose").addEventListener("click", closeTour);
        card.querySelector("#tourBtnSkip").addEventListener("click", closeTour);
        card.querySelector("#tourBtnPrev").addEventListener("click", () => {
            if (currentStep > 0) {
                currentStep -= 1;
                renderStep();
            }
        });
        card.querySelector("#tourBtnNext").addEventListener("click", () => {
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
        if (step.target === "#appChofer") {
            const fab = document.getElementById("appChoferFab");
            if (fab && !fab.classList.contains("hidden")) fab.click();
        }
        setTimeout(() => applyHighlight(step.target), 120);

        card.querySelector("#tourBadge").textContent = step.badge;
        card.querySelector("#tourTitle").textContent = step.title;
        card.querySelector("#tourText").textContent = step.text;

        const prevBtn = card.querySelector("#tourBtnPrev");
        prevBtn.style.display = currentStep === 0 ? "none" : "inline-flex";

        const nextBtn = card.querySelector("#tourBtnNext");
        nextBtn.textContent = currentStep === STEPS.length - 1 ? "Terminar" : "Siguiente";

        const dotsEl = card.querySelector("#tourDots");
        dotsEl.innerHTML = STEPS.map((_, idx) => {
            const active = idx === currentStep;
            return `<span class="inline-block h-1.5 rounded-full transition-all ${
                active ? "w-4 bg-orange-500" : "w-1.5 bg-slate-300"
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
        const card = document.getElementById("renoTourCard");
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
