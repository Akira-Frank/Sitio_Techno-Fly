// Simplificación de FORJA: vistas secundarias y exportación quedan detrás de "Más".
(function () {
    function toggle(el, show) {
        el.classList.toggle("hidden", !show);
        el.classList.toggle("inline-flex", show);
    }

    document.addEventListener("DOMContentLoaded", () => {
        const btnOpc = document.getElementById("btnMasOpciones");
        const opc = document.getElementById("opcionesAvanzadas");
        if (btnOpc && opc) {
            btnOpc.addEventListener("click", () => {
                const show = opc.classList.contains("hidden");
                toggle(opc, show);
                btnOpc.textContent = show ? "⚙ Menos" : "⚙ Más";
            });
        }

        const btnVistas = document.getElementById("btnMasVistas");
        const extra = document.getElementById("vistasExtra");
        if (btnVistas && extra) {
            btnVistas.addEventListener("click", () => {
                const show = extra.classList.contains("hidden");
                toggle(extra, show);
                btnVistas.firstChild.textContent = show ? "Menos ▴" : "Más ▾";
            });

            document.querySelectorAll("#vistasExtra .nav-tab").forEach((tab) =>
                tab.addEventListener("click", () => toggle(extra, true))
            );
        }

        const badge = document.getElementById("badgeAlertasNav");
        const dot = document.getElementById("dotMasVistas");
        if (badge && dot) {
            const sync = () => dot.classList.toggle("hidden", !(Number(badge.textContent) > 0));
            new MutationObserver(sync).observe(badge, { childList: true, characterData: true, subtree: true });
            sync();
        }
    });
})();
