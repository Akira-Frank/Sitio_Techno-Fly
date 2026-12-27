// Simplificación de la demo: lo avanzado queda detrás de "Más".
(function () {
    function toggle(el, show) {
        el.classList.toggle('hidden', !show);
        el.classList.toggle('inline-flex', show);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const btnOpc = document.getElementById('btnMasOpciones');
        const opc = document.getElementById('opcionesAvanzadas');
        btnOpc.addEventListener('click', () => {
            const show = opc.classList.contains('hidden');
            toggle(opc, show);
            btnOpc.textContent = show ? '⚙ Menos opciones' : '⚙ Más opciones';
        });

        const btnVistas = document.getElementById('btnMasVistas');
        const extra = document.getElementById('vistasExtra');
        btnVistas.addEventListener('click', () => {
            const show = extra.classList.contains('hidden');
            toggle(extra, show);
            btnVistas.firstChild.textContent = show ? 'Menos ▴' : 'Más ▾';
        });

        // Si el usuario cambia a una vista secundaria (p. ej. desde el tour), mostrarlas.
        document.querySelectorAll('#vistasExtra .nav-tab').forEach((tab) =>
            tab.addEventListener('click', () => toggle(extra, true))
        );

        // Punto naranja en "Más" cuando hay incidencias pendientes.
        const badge = document.getElementById('badgeIncidenciasNav');
        const dot = document.getElementById('dotMasVistas');
        const sync = () => dot.classList.toggle('hidden', !(Number(badge.textContent) > 0));
        new MutationObserver(sync).observe(badge, { childList: true, characterData: true, subtree: true });
        sync();
    });
})();
