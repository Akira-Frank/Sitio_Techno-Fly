// ============================================================================
// RENO — App del Chofer simulada (celular en pantalla)
// Usa el mismo estado del tablero (state, guardarEstado, renderTodo, mostrarToast)
// ============================================================================
(function () {
    let rutaId = null;
    let abierta = window.innerWidth >= 1280;

    function horaActual() {
        const d = new Date();
        return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    }

    function rutaActual() {
        const rutas = state.data.rutas;
        return rutas.find((r) => r.id === rutaId) || rutas[0];
    }

    function paradaActual(ruta) {
        return ruta.paradas.find((p) => p.estatus === 'EN_CAMINO') ||
            ruta.paradas.find((p) => p.estatus === 'PENDIENTE');
    }

    function avanzarSiguiente(ruta) {
        if (!ruta.paradas.some((p) => p.estatus === 'EN_CAMINO')) {
            const sig = ruta.paradas.find((p) => p.estatus === 'PENDIENTE');
            if (sig) sig.estatus = 'EN_CAMINO';
        }
    }

    function registrarEvento(texto) {
        const el = document.getElementById('appUltimoEvento');
        if (el) el.textContent = `[${horaActual()}] ${texto}`;
    }

    function confirmarEntrega() {
        const ruta = rutaActual();
        const p = paradaActual(ruta);
        if (!p) return;
        p.estatus = 'ENTREGADA';
        p.hora = horaActual();
        p.evidenciaTipo = 'ENTREGADA';
        p.firma = `${p.cliente.split(' ')[0]} (Firma en App)`;
        p.notas = 'Entrega confirmada desde App Chofer con foto, firma y GPS.';
        ruta.kmActual += 9;
        avanzarSiguiente(ruta);

        guardarEstado();
        renderTodo();
        registrarEvento(`ENTREGA_OK ${p.guia} → tablero y portal cliente actualizados`);
        mostrarToast(`📱 ${ruta.operador} confirmó ${p.guia} desde la app.`, 'success');
    }

    function reportarIncidencia() {
        const ruta = rutaActual();
        const p = paradaActual(ruta);
        if (!p) return;
        const hora = horaActual();
        p.estatus = 'INCIDENCIA';
        p.hora = hora;
        p.notas = 'Cliente ausente — reportado desde App Chofer.';

        state.data.incidencias.unshift({
            id: `INC-${500 + state.data.incidencias.length}`,
            guia: p.guia,
            sede: ruta.sede,
            cliente: p.cliente,
            operador: ruta.operador,
            producto: p.producto,
            motivo: 'Cliente ausente',
            prioridad: 'ALTA',
            estatus: 'PENDIENTE',
            hora: `Hoy ${hora}`,
            intentos: 1,
            direccion: p.direccion,
            detalle: 'Reportado desde la App del Chofer con foto de fachada y ubicación GPS.',
            accionTomada: null
        });
        if (state.data.motivosPareto['Cliente ausente'] !== undefined) {
            state.data.motivosPareto['Cliente ausente'] += 1;
        }
        avanzarSiguiente(ruta);

        guardarEstado();
        renderTodo();
        registrarEvento(`INCIDENCIA ${p.guia} → Centro de Incidencias notificado`);
        mostrarToast(`⚠️ Incidencia de ${p.guia} enviada desde la app.`, 'warning');
    }

    function crearCelular() {
        const fab = document.createElement('button');
        fab.id = 'appChoferFab';
        fab.type = 'button';
        fab.className = 'fixed left-3 bottom-3 sm:left-6 sm:bottom-6 z-[9997] bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-xl flex items-center gap-2 transition';
        fab.innerHTML = '<span class="inline-block w-2 h-2 rounded-full bg-orange-500 pulse-dot"></span> 📱 App Chofer';
        fab.addEventListener('click', () => toggle(true));

        const phone = document.createElement('aside');
        phone.id = 'appChofer';
        phone.setAttribute('aria-label', 'App del chofer simulada');
        phone.className = 'fixed left-3 bottom-3 sm:left-6 sm:bottom-6 z-[9997] w-[280px] rounded-[2.2rem] border-[9px] border-slate-900 bg-slate-900 shadow-2xl overflow-hidden';
        phone.innerHTML = `
            <div class="bg-slate-900 flex justify-center pb-1"><div class="w-20 h-4 bg-black rounded-b-xl"></div></div>
            <div class="bg-white rounded-[1.5rem] overflow-hidden">
                <div class="bg-blue-800 text-white px-4 py-3 flex items-center justify-between">
                    <div>
                        <p class="text-[10px] uppercase tracking-wider text-blue-200 font-semibold">RENO Chofer</p>
                        <p id="appOperador" class="text-sm font-bold leading-tight"></p>
                    </div>
                    <button id="appCerrar" type="button" class="text-blue-200 hover:text-white text-sm font-bold px-1" aria-label="Minimizar">—</button>
                </div>
                <div class="p-3 space-y-3">
                    <select id="appSelectRuta" class="w-full text-xs border border-slate-300 rounded-lg px-2 py-1.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-600"></select>
                    <div>
                        <div class="flex justify-between text-[11px] text-slate-500 mb-1">
                            <span>Avance de ruta</span><span id="appAvanceTxt" class="font-semibold text-slate-700"></span>
                        </div>
                        <div class="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div id="appAvanceBar" class="h-full bg-orange-500 rounded-full transition-all duration-300"></div>
                        </div>
                    </div>
                    <div id="appParada" class="rounded-xl border border-slate-200 bg-slate-50 p-3"></div>
                    <div id="appAcciones" class="space-y-2">
                        <button id="appBtnEntregar" type="button" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2.5 rounded-lg transition">
                            📷 Confirmar entrega (foto + firma)
                        </button>
                        <button id="appBtnIncidencia" type="button" class="w-full bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-xs font-semibold py-2.5 rounded-lg transition">
                            ⚠️ Cliente ausente / incidencia
                        </button>
                    </div>
                    <p id="appUltimoEvento" class="text-[10px] font-mono text-slate-500 bg-slate-100 rounded-md px-2 py-1.5 break-words">Listo para operar.</p>
                </div>
            </div>
        `;

        document.body.appendChild(fab);
        document.body.appendChild(phone);

        phone.querySelector('#appCerrar').addEventListener('click', () => toggle(false));
        phone.querySelector('#appSelectRuta').addEventListener('change', (e) => {
            rutaId = e.target.value;
            renderCelular();
        });
        phone.querySelector('#appBtnEntregar').addEventListener('click', confirmarEntrega);
        phone.querySelector('#appBtnIncidencia').addEventListener('click', reportarIncidencia);

        toggle(abierta);
    }

    function toggle(mostrar) {
        abierta = mostrar;
        const phone = document.getElementById('appChofer');
        const fab = document.getElementById('appChoferFab');
        if (!phone || !fab) return;
        phone.classList.toggle('hidden', !mostrar);
        fab.classList.toggle('hidden', mostrar);
    }

    function renderCelular() {
        if (!document.getElementById('appChofer') || !state.data) return;
        const rutas = state.data.rutas;
        if (!rutaId || !rutas.some((r) => r.id === rutaId)) rutaId = rutas[0].id;
        const ruta = rutaActual();

        const sel = document.getElementById('appSelectRuta');
        sel.innerHTML = rutas.map((r) => `<option value="${r.id}">${r.id} · ${r.operador}</option>`).join('');
        sel.value = ruta.id;

        document.getElementById('appOperador').textContent = ruta.operador;

        const cerradas = ruta.paradas.filter((p) => p.estatus === 'ENTREGADA' || p.estatus === 'INCIDENCIA').length;
        const total = ruta.paradas.length;
        document.getElementById('appAvanceTxt').textContent = `${cerradas}/${total} paradas`;
        document.getElementById('appAvanceBar').style.width = `${Math.round((cerradas / total) * 100)}%`;

        const p = paradaActual(ruta);
        const cont = document.getElementById('appParada');
        const acciones = document.getElementById('appAcciones');
        if (!p) {
            cont.innerHTML = `
                <p class="text-sm font-bold text-emerald-700">✅ Ruta completada</p>
                <p class="text-[11px] text-slate-500 mt-1">Todas las paradas de ${ruta.id} fueron cerradas. Elige otra ruta o reinicia la demo.</p>`;
            acciones.classList.add('hidden');
            return;
        }
        acciones.classList.remove('hidden');
        cont.innerHTML = `
            <div class="flex items-center justify-between">
                <span class="text-[10px] font-bold uppercase tracking-wider text-blue-700">Siguiente entrega</span>
                <span class="text-[10px] font-semibold text-slate-500">${p.hora || ''}</span>
            </div>
            <p class="mt-1 text-sm font-bold text-slate-900">${p.cliente}</p>
            <p class="text-[11px] text-slate-600 leading-snug">${p.direccion}</p>
            <p class="mt-1.5 text-[11px] text-slate-700"><span class="font-semibold">${p.guia}</span> · ${p.producto}</p>`;
    }

    // Reaccionar a cualquier cambio del tablero (filtros, simulación, reinicio)
    const renderOriginal = window.renderTodo;
    window.renderTodo = function () {
        renderOriginal.apply(this, arguments);
        renderCelular();
    };

    document.addEventListener('DOMContentLoaded', () => {
        crearCelular();
        renderCelular();
    });
})();
