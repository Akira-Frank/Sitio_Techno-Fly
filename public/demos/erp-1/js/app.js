// ============================================================================
// TECHNO-FLY LOGISTICS | RENO DEMO COMERCIAL — MOTOR INTERACTIVO
// ============================================================================

const STORAGE_KEY = 'reno_demo_comercial_v1';

let state = {
    view: 'indicadores',
    sede: 'TODAS',
    periodo: 'DIA',
    rutaSeleccionadaId: null,
    incFiltro: 'TODAS',
    busqueda: '',
    data: null
};

let charts = {
    tendencia: null,
    cubicaje: null,
    pareto: null,
    operadores: null
};

let mapInstance = null;
let mapLayerGroup = null;

// --- Inicialización ---
document.addEventListener('DOMContentLoaded', () => {
    cargarEstado();
    vincularEventos();
    renderTodo();
});

function clonarInicial() {
    return JSON.parse(JSON.stringify(RENO_MOCK_INITIAL));
}

function cargarEstado() {
    try {
        const guardado = localStorage.getItem(STORAGE_KEY);
        state.data = guardado ? JSON.parse(guardado) : clonarInicial();
    } catch {
        state.data = clonarInicial();
    }
    state.rutaSeleccionadaId = state.data.rutas[0]?.id || null;
}

function guardarEstado() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
    } catch { /* sin persistencia si localStorage está bloqueado */ }
}

function mostrarToast(texto, tipo = 'info') {
    const container = document.getElementById('toastContainer');
    const color = tipo === 'success'
        ? 'bg-emerald-700 text-white'
        : tipo === 'warning'
            ? 'bg-orange-600 text-white'
            : 'bg-slate-900 text-white';

    const el = document.createElement('div');
    el.className = `toast-item ${color} text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2`;
    el.textContent = texto;
    container.appendChild(el);
    setTimeout(() => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.25s';
        setTimeout(() => el.remove(), 260);
    }, 3000);
}

// --- Eventos UI ---
function vincularEventos() {
    // Pestañas de vista
    document.querySelectorAll('.nav-tab').forEach(btn => {
        btn.addEventListener('click', () => cambiarVista(btn.dataset.view));
    });

    // Selector de Sede
    document.getElementById('selectSede').addEventListener('change', (e) => {
        state.sede = e.target.value;
        const rutasVisibles = obtenerRutasFiltradas();
        if (rutasVisibles.length > 0 && !rutasVisibles.some(r => r.id === state.rutaSeleccionadaId)) {
            state.rutaSeleccionadaId = rutasVisibles[0].id;
        }
        renderTodo();
    });

    // Selector de Periodo
    document.querySelectorAll('.periodo-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            state.periodo = btn.dataset.periodo;
            document.querySelectorAll('.periodo-btn').forEach(b => {
                const activo = b.dataset.periodo === state.periodo;
                b.className = activo
                    ? 'periodo-btn px-2.5 py-1.5 rounded-md bg-blue-700 text-white'
                    : 'periodo-btn px-2.5 py-1.5 rounded-md text-slate-600 hover:text-slate-900';
            });
            renderTodo();
        });
    });

    // Búsqueda en tabla
    document.getElementById('inputBuscarTabla').addEventListener('input', (e) => {
        state.busqueda = e.target.value.trim().toLowerCase();
        renderTablaEnvios();
    });

    // Filtro de incidencias
    document.querySelectorAll('.inc-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            state.incFiltro = btn.dataset.incFilter;
            document.querySelectorAll('.inc-filter-btn').forEach(b => {
                const activo = b.dataset.incFilter === state.incFiltro;
                b.className = activo
                    ? 'inc-filter-btn px-3 py-1.5 rounded-md bg-blue-700 text-white'
                    : 'inc-filter-btn px-3 py-1.5 rounded-md text-slate-600';
            });
            renderIncidencias();
        });
    });

    // Simular entrega en vivo
    document.getElementById('btnSimularAvance').addEventListener('click', simularAvanceEntrega);
    document.getElementById('btnSimularAvanceRutas').addEventListener('click', simularAvanceEntrega);

    // Exportación Excel
    document.getElementById('btnExportExcel').addEventListener('click', () => exportarExcel('gerencial'));
    document.getElementById('btnExportPortalExcel').addEventListener('click', () => exportarExcel('portal'));

    // Reset Demo
    document.getElementById('btnResetDemo').addEventListener('click', () => {
        localStorage.removeItem(STORAGE_KEY);
        state.data = clonarInicial();
        state.sede = 'TODAS';
        state.periodo = 'DIA';
        document.getElementById('selectSede').value = 'TODAS';
        renderTodo();
        mostrarToast('Datos de la demo reiniciados correctamente.', 'info');
    });

    // Modales
    document.getElementById('btnCerrarModalEv').addEventListener('click', () => toggleModal('modalEvidencia', false));
    document.getElementById('modalEvidencia').addEventListener('click', (e) => {
        if (e.target.id === 'modalEvidencia') toggleModal('modalEvidencia', false);
    });

    document.getElementById('btnContacto').addEventListener('click', () => { window.location.href = '/#contacto'; });
    document.getElementById('btnCerrarModalContacto').addEventListener('click', () => toggleModal('modalContacto', false));
    document.getElementById('modalContacto').addEventListener('click', (e) => {
        if (e.target.id === 'modalContacto') toggleModal('modalContacto', false);
    });
    document.getElementById('formContacto').addEventListener('submit', (e) => {
        e.preventDefault();
        toggleModal('modalContacto', false);
        e.target.reset();
        mostrarToast('Solicitud recibida. Un especialista te contactará a la brevedad.', 'success');
    });
}

function toggleModal(id, abrir) {
    const el = document.getElementById(id);
    if (abrir) {
        el.classList.remove('hidden');
        el.classList.add('flex');
    } else {
        el.classList.add('hidden');
        el.classList.remove('flex');
    }
}

function cambiarVista(vista) {
    state.view = vista;
    document.querySelectorAll('.nav-tab').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.view === vista);
        if (btn.dataset.view !== vista) {
            btn.classList.add('text-slate-600');
        } else {
            btn.classList.remove('text-slate-600');
        }
    });

    document.querySelectorAll('.view-panel').forEach(sec => {
        sec.classList.toggle('active', sec.id === `view-${vista}`);
    });

    const badge = document.getElementById('badgeModoVista');
    badge.textContent = vista === 'portal' ? 'Portal Cliente' : 'Vista Gerencia';
    badge.className = vista === 'portal'
        ? 'text-[11px] font-semibold px-2 py-0.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200'
        : 'text-[11px] font-semibold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200';

    if (vista === 'rutas') {
        setTimeout(() => {
            inicializarORefrescarMapa();
        }, 60);
    }
}

// --- Helpers de filtrado ---
function obtenerRutasFiltradas() {
    return state.sede === 'TODAS'
        ? state.data.rutas
        : state.data.rutas.filter(r => r.sede === state.sede);
}

function obtenerParadasFiltradas() {
    const rutas = obtenerRutasFiltradas();
    const lista = [];
    rutas.forEach(r => {
        r.paradas.forEach(p => {
            lista.push({ ...p, rutaId: r.id, sede: r.sede, operador: r.operador, unidad: r.unidad });
        });
    });
    return lista;
}

function obtenerIncidenciasFiltradas() {
    return state.data.incidencias.filter(inc => {
        const matchSede = state.sede === 'TODAS' || inc.sede === state.sede;
        const matchEstado = state.incFiltro === 'TODAS' || inc.estatus === state.incFiltro;
        return matchSede && matchEstado;
    });
}

// --- Renderizado general ---
function renderTodo() {
    renderKPIs();
    renderCharts();
    renderTablaEnvios();
    renderRutasPanel();
    renderIncidencias();
    renderPortalCliente();
    if (state.view === 'rutas') {
        inicializarORefrescarMapa();
    }
}

function renderKPIs() {
    const sedeInfo = state.data.sedes[state.sede];
    const periodoInfo = state.data.periodos[state.periodo];
    const sedeRatio = state.sede === 'TODAS' ? 1 : (state.sede === 'MTY' ? 0.38 : state.sede === 'GDL' ? 0.34 : 0.28);

    const paradas = obtenerParadasFiltradas();
    const entregadasLive = paradas.filter(p => p.estatus === 'ENTREGADA').length;
    const baseEntregas = Math.round(215 * sedeRatio * periodoInfo.factor) + entregadasLive;

    const incidenciasPendientes = state.data.incidencias.filter(i =>
        (state.sede === 'TODAS' || i.sede === state.sede) && i.estatus === 'PENDIENTE'
    ).length;

    const slaCalc = Math.min(99.2, Math.max(88.0, (96.2 - incidenciasPendientes * 0.45 + entregadasLive * 0.12))).toFixed(1);

    document.getElementById('kpiEntregas').textContent = baseEntregas.toLocaleString('es-MX');
    document.getElementById('kpiEntregasSub').textContent = `${sedeInfo.nombre} • ${periodoInfo.label}`;

    document.getElementById('kpiSla').textContent = `${slaCalc}%`;
    document.getElementById('kpiSlaBar').style.width = `${slaCalc}%`;

    if (sedeInfo.capacidadM3 > 0) {
        const pct = Math.round((sedeInfo.ocupadoM3 / sedeInfo.capacidadM3) * 100);
        document.getElementById('kpiCubicaje').textContent = `${sedeInfo.ocupadoM3} m³`;
        document.getElementById('kpiCubicajePct').textContent = `${pct}%`;
        document.getElementById('kpiCubicajeSub').textContent = `De ${sedeInfo.capacidadM3} m³ disponibles`;
    } else {
        document.getElementById('kpiCubicaje').textContent = 'Directo';
        document.getElementById('kpiCubicajePct').textContent = '0 m³';
        document.getElementById('kpiCubicajeSub').textContent = 'Carga directa en andén de tienda';
    }

    document.getElementById('kpiIncidencias').textContent = incidenciasPendientes;
    const badgeNav = document.getElementById('badgeIncidenciasNav');
    badgeNav.textContent = incidenciasPendientes;
    badgeNav.classList.toggle('hidden', incidenciasPendientes === 0);
    document.getElementById('labelPeriodoChart').textContent = periodoInfo.label;
}

// --- Gráficas Chart.js ---
function renderCharts() {
    const periodoInfo = state.data.periodos[state.periodo];
    const sedeRatio = state.sede === 'TODAS' ? 1 : (state.sede === 'MTY' ? 0.40 : state.sede === 'GDL' ? 0.34 : 0.26);

    const entregasSerie = periodoInfo.entregasBase.map(v => Math.max(2, Math.round(v * sedeRatio)));
    const reintentosSerie = periodoInfo.reintentosBase.map(v => Math.max(0, Math.round(v * sedeRatio)));

    // 1. Tendencia Entregas y SLA
    destruirChart('tendencia');
    charts.tendencia = new Chart(document.getElementById('chartTendencia'), {
        type: 'bar',
        data: {
            labels: periodoInfo.tendenciaLabels,
            datasets: [
                {
                    label: 'Entregas Exitosas',
                    data: entregasSerie,
                    backgroundColor: '#1e40af',
                    borderRadius: 6,
                    order: 2
                },
                {
                    label: 'Reintentos',
                    data: reintentosSerie,
                    backgroundColor: '#f97316',
                    borderRadius: 6,
                    order: 2
                },
                {
                    label: 'SLA (%)',
                    data: periodoInfo.slaBase,
                    type: 'line',
                    borderColor: '#0284c7',
                    backgroundColor: '#0284c7',
                    tension: 0.35,
                    yAxisID: 'y1',
                    order: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
            scales: {
                y: { beginAtZero: true, grid: { color: '#f1f5f9' } },
                y1: { position: 'right', min: 85, max: 100, grid: { drawOnChartArea: false }, ticks: { callback: v => v + '%' } }
            }
        }
    });

    // 2. Cubicaje por Bodega
    destruirChart('cubicaje');
    const sedeObj = state.data.sedes[state.sede];
    const labelsCub = state.sede === 'TODAS'
        ? ['Monterrey Ocupado', 'Guadalajara Ocupado', 'Espacio Disponible']
        : sedeObj.capacidadM3 > 0
            ? [`${sedeObj.nombre} Ocupado`, 'Espacio Disponible']
            : ['Recolección Directa (Sin bodega)'];
    const dataCub = state.sede === 'TODAS'
        ? [state.data.sedes.MTY.ocupadoM3, state.data.sedes.GDL.ocupadoM3, 1080 - state.data.sedes.MTY.ocupadoM3 - state.data.sedes.GDL.ocupadoM3]
        : sedeObj.capacidadM3 > 0
            ? [sedeObj.ocupadoM3, sedeObj.capacidadM3 - sedeObj.ocupadoM3]
            : [100];

    charts.cubicaje = new Chart(document.getElementById('chartCubicaje'), {
        type: 'doughnut',
        data: {
            labels: labelsCub,
            datasets: [{
                data: dataCub,
                backgroundColor: ['#1e40af', '#f97316', '#e2e8f0'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '68%',
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } }
        }
    });

    // 3. Pareto de motivos
    destruirChart('pareto');
    const motivosKeys = Object.keys(state.data.motivosPareto);
    const motivosVals = motivosKeys.map(k => Math.max(1, Math.round(state.data.motivosPareto[k] * sedeRatio)));
    charts.pareto = new Chart(document.getElementById('chartPareto'), {
        type: 'bar',
        data: {
            labels: motivosKeys,
            datasets: [{
                label: 'Casos registrados',
                data: motivosVals,
                backgroundColor: ['#f97316', '#fb923c', '#1e40af', '#3b82f6', '#64748b'],
                borderRadius: 6
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: { x: { beginAtZero: true, grid: { color: '#f1f5f9' } }, y: { grid: { display: false } } }
        }
    });

    // 4. Operadores
    destruirChart('operadores');
    const ops = state.sede === 'TODAS'
        ? state.data.operadores
        : state.data.operadores.filter(o => o.sede === state.sede);

    charts.operadores = new Chart(document.getElementById('chartOperadores'), {
        type: 'bar',
        data: {
            labels: ops.map(o => o.nombre.split(' ')[0] + ' (' + o.sede + ')'),
            datasets: [
                {
                    label: 'Entregas',
                    data: ops.map(o => Math.round(o.entregas * (state.periodo === 'DIA' ? 1 : state.periodo === 'SEMANA' ? 5.5 : 22))),
                    backgroundColor: '#1e40af',
                    borderRadius: 6
                },
                {
                    label: 'Km Recorridos',
                    data: ops.map(o => Math.round(o.km * (state.periodo === 'DIA' ? 1 : state.periodo === 'SEMANA' ? 5.5 : 22))),
                    backgroundColor: '#94a3b8',
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: 'bottom', labels: { boxWidth: 10, font: { size: 11 } } } },
            scales: { y: { beginAtZero: true, grid: { color: '#f1f5f9' } } }
        }
    });
}

function destruirChart(key) {
    if (charts[key]) {
        charts[key].destroy();
        charts[key] = null;
    }
}

// --- Tabla operativa ---
function renderTablaEnvios() {
    const tbody = document.getElementById('tbodyEnvios');
    const paradas = obtenerParadasFiltradas().filter(p => {
        if (!state.busqueda) return true;
        return `${p.guia} ${p.cliente} ${p.producto} ${p.operador} ${p.direccion}`.toLowerCase().includes(state.busqueda);
    });

    tbody.innerHTML = paradas.map(p => `
        <tr class="hover:bg-slate-50 transition">
            <td class="py-3 px-4 font-bold text-slate-900">${p.guia}</td>
            <td class="py-3 px-4">
                <div class="font-semibold text-slate-800">${p.cliente}</div>
                <div class="text-[11px] text-slate-500">${p.direccion}</div>
            </td>
            <td class="py-3 px-4 text-slate-700">${p.producto}</td>
            <td class="py-3 px-4 font-medium text-slate-600">${p.volumenM3.toFixed(2)} m³</td>
            <td class="py-3 px-4 text-slate-700">${p.operador}</td>
            <td class="py-3 px-4">${badgeEstatus(p.estatus)}</td>
            <td class="py-3 px-4 text-right">
                ${p.evidenciaTipo
                    ? `<button onclick="abrirEvidenciaPorGuia('${p.guia}')" class="text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-md transition">Ver foto</button>`
                    : `<span class="text-[11px] text-slate-400">En curso</span>`
                }
            </td>
        </tr>
    `).join('');
}

function badgeEstatus(est) {
    const map = {
        ENTREGADA: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        EN_CAMINO: 'bg-blue-50 text-blue-700 border-blue-200',
        INCIDENCIA: 'bg-orange-50 text-orange-700 border-orange-200',
        PENDIENTE: 'bg-slate-100 text-slate-600 border-slate-200'
    };
    const label = {
        ENTREGADA: 'Entregada',
        EN_CAMINO: 'En camino',
        INCIDENCIA: 'Incidencia',
        PENDIENTE: 'Pendiente'
    };
    return `<span class="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${map[est] || map.PENDIENTE}">${label[est] || est}</span>`;
}

// --- Rutas y Mapa Leaflet ---
function renderRutasPanel() {
    const rutas = obtenerRutasFiltradas();
    const contUnidades = document.getElementById('listaUnidades');

    if (rutas.length === 0) {
        contUnidades.innerHTML = '<div class="bg-white p-4 rounded-xl border border-slate-200 text-xs text-slate-500">Sin rutas para esta sede.</div>';
        return;
    }

    if (!rutas.some(r => r.id === state.rutaSeleccionadaId)) {
        state.rutaSeleccionadaId = rutas[0].id;
    }

    contUnidades.innerHTML = rutas.map(r => {
        const total = r.paradas.length;
        const ok = r.paradas.filter(p => p.estatus === 'ENTREGADA').length;
        const pct = Math.round((ok / total) * 100);
        const sel = r.id === state.rutaSeleccionadaId;

        return `
            <div onclick="seleccionarRuta('${r.id}')" class="cursor-pointer bg-white p-4 rounded-xl border transition ${sel ? 'border-blue-600 ring-2 ring-blue-100 shadow-sm' : 'border-slate-200 hover:border-slate-300'}">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-extrabold text-blue-800">${r.id}</span>
                    <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${r.modo === 'BODEGA_PROPIA' ? 'bg-slate-100 text-slate-700' : 'bg-orange-50 text-orange-700'}">
                        ${r.modo === 'BODEGA_PROPIA' ? 'Bodega Propia' : 'Directo Tienda'}
                    </span>
                </div>
                <p class="text-sm font-bold text-slate-900 mt-1">${r.operador}</p>
                <p class="text-xs text-slate-500">${r.unidad}</p>
                <div class="mt-3">
                    <div class="flex justify-between text-[11px] font-semibold text-slate-600 mb-1">
                        <span>Avance: ${ok}/${total} entregas</span>
                        <span>${pct}%</span>
                    </div>
                    <div class="w-full bg-slate-100 rounded-full h-1.5">
                        <div class="bg-blue-700 h-1.5 rounded-full transition-all" style="width:${pct}%"></div>
                    </div>
                </div>
                <div class="mt-2.5 flex justify-between text-[11px] text-slate-500">
                    <span>Odómetro: ${r.kmActual.toLocaleString('es-MX')} km</span>
                    <span class="font-semibold text-slate-700">+${r.kmActual - r.kmSalida} km hoy</span>
                </div>
            </div>
        `;
    }).join('');

    // Paradas de la ruta activa
    const rutaActiva = rutas.find(r => r.id === state.rutaSeleccionadaId) || rutas[0];
    document.getElementById('mapaTitulo').textContent = `${rutaActiva.id} • ${rutaActiva.operador} (${rutaActiva.unidad})`;

    document.getElementById('listaParadasRuta').innerHTML = rutaActiva.paradas.map((p, idx) => `
        <div class="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50/60">
            <div class="flex items-start gap-3">
                <div class="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${idx + 1}</div>
                <div>
                    <div class="flex items-center gap-2">
                        <span class="text-xs font-bold text-slate-900">${p.guia}</span>
                        <span class="text-xs font-semibold text-slate-700">${p.cliente}</span>
                    </div>
                    <p class="text-xs text-slate-500">${p.direccion} • <span class="font-medium text-slate-700">${p.producto}</span></p>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <span class="text-[11px] text-slate-500 font-medium">${p.hora}</span>
                ${badgeEstatus(p.estatus)}
                ${p.evidenciaTipo ? `<button onclick="abrirEvidenciaPorGuia('${p.guia}')" class="text-xs font-semibold text-blue-700 hover:underline">Foto</button>` : ''}
            </div>
        </div>
    `).join('');
}

window.seleccionarRuta = function (rutaId) {
    state.rutaSeleccionadaId = rutaId;
    renderRutasPanel();
    inicializarORefrescarMapa();
};

function inicializarORefrescarMapa() {
    if (typeof L === 'undefined') return;
    if (!mapInstance) {
        mapInstance = L.map('mapRutas').setView([25.6751, -100.3185], 12);
        L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri',
            maxZoom: 18
        }).addTo(mapInstance);
        mapLayerGroup = L.layerGroup().addTo(mapInstance);
    }

    mapInstance.invalidateSize();
    mapLayerGroup.clearLayers();

    const rutas = obtenerRutasFiltradas();
    const rutaActiva = rutas.find(r => r.id === state.rutaSeleccionadaId) || rutas[0];
    if (!rutaActiva) return;

    const puntosLinea = [rutaActiva.origen];
    const colorPorEstatus = {
        ENTREGADA: '#10b981',
        EN_CAMINO: '#2563eb',
        INCIDENCIA: '#f97316',
        PENDIENTE: '#64748b'
    };

    // Pin de origen (Hub / Andén)
    const iconOrigen = L.divIcon({
        className: '',
        html: `<div style="background:#0f172a;color:#fff;width:28px;height:28px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,0.3);">H</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
    });
    L.marker(rutaActiva.origen, { icon: iconOrigen })
        .bindPopup(`<strong>Origen / Hub</strong><br>${rutaActiva.unidad}`)
        .addTo(mapLayerGroup);

    rutaActiva.paradas.forEach((p, idx) => {
        puntosLinea.push(p.coords);
        const bg = colorPorEstatus[p.estatus] || '#64748b';
        const iconParada = L.divIcon({
            className: '',
            html: `<div style="background:${bg};color:#fff;width:26px;height:26px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:11px;border:2px solid #fff;box-shadow:0 3px 8px rgba(0,0,0,0.28);">${idx + 1}</div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13]
        });

        L.marker(p.coords, { icon: iconParada })
            .bindPopup(`
                <div style="font-family:Inter,sans-serif;font-size:12px;min-width:180px;">
                    <strong>${p.guia} — ${p.cliente}</strong><br>
                    <span style="color:#475569;">${p.producto}</span><br>
                    <span style="color:#64748b;font-size:11px;">${p.direccion}</span><br>
                    <div style="margin-top:6px;font-weight:700;color:${bg};">${p.estatus} (${p.hora})</div>
                </div>
            `)
            .addTo(mapLayerGroup);
    });

    const linea = L.polyline(puntosLinea, { color: '#1e40af', weight: 3.5, opacity: 0.75, dashArray: '6, 6' }).addTo(mapLayerGroup);
    mapInstance.fitBounds(linea.getBounds().pad(0.22));
}

// --- Simulador de entrega en vivo ---
function simularAvanceEntrega() {
    const rutas = obtenerRutasFiltradas();
    let paradaActualizada = null;
    let rutaAfectada = null;

    for (const r of rutas) {
        const enCamino = r.paradas.find(p => p.estatus === 'EN_CAMINO' || p.estatus === 'PENDIENTE');
        if (enCamino) {
            const ahora = new Date();
            const hh = String(ahora.getHours()).padStart(2, '0');
            const mm = String(ahora.getMinutes()).padStart(2, '0');
            enCamino.estatus = 'ENTREGADA';
            enCamino.hora = `${hh}:${mm}`;
            enCamino.evidenciaTipo = 'ENTREGADA';
            enCamino.firma = enCamino.cliente.split(' ')[0] + ' (Firma digital)';
            enCamino.notas = 'Entrega simulada en vivo con evidencia fotográfica y GPS.';
            r.kmActual += 9;

            const siguiente = r.paradas.find(p => p.estatus === 'PENDIENTE');
            if (siguiente) siguiente.estatus = 'EN_CAMINO';

            paradaActualizada = enCamino;
            rutaAfectada = r;
            break;
        }
    }

    if (!paradaActualizada) {
        mostrarToast('Todas las entregas activas ya fueron completadas. Puedes reiniciar la demo arriba.', 'warning');
        return;
    }

    guardarEstado();
    renderTodo();
    mostrarToast(`✅ ${paradaActualizada.guia} entregada por ${rutaAfectada.operador}. KPIs y mapa actualizados.`, 'success');
}

// --- Centro de Incidencias ---
function renderIncidencias() {
    const grid = document.getElementById('gridIncidencias');
    const lista = obtenerIncidenciasFiltradas();

    if (lista.length === 0) {
        grid.innerHTML = `<div class="md:col-span-2 bg-white p-8 rounded-xl border border-slate-200 text-center text-sm text-slate-500">No hay incidencias en esta categoría.</div>`;
        return;
    }

    grid.innerHTML = lista.map(inc => {
        const pendiente = inc.estatus === 'PENDIENTE';
        return `
            <div class="bg-white rounded-xl border ${pendiente ? 'border-orange-200' : 'border-slate-200'} p-5 flex flex-col justify-between gap-4">
                <div>
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2">
                            <span class="text-xs font-extrabold text-slate-900">${inc.id}</span>
                            <span class="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">${inc.guia}</span>
                            <span class="text-[11px] font-semibold text-slate-500">${inc.sede}</span>
                        </div>
                        <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full ${pendiente ? 'bg-orange-100 text-orange-700' : 'bg-emerald-100 text-emerald-700'}">
                            ${pendiente ? 'Pendiente' : 'Resuelta'}
                        </span>
                    </div>

                    <h3 class="text-sm font-bold text-slate-900 mt-2.5">${inc.motivo} — ${inc.cliente}</h3>
                    <p class="text-xs text-slate-600 mt-1">${inc.producto} • Operador: <strong>${inc.operador}</strong></p>
                    <p class="text-xs text-slate-500 mt-1">${inc.direccion}</p>
                    <p class="text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2.5 mt-3">${inc.detalle}</p>
                    ${inc.accionTomada ? `<p class="text-xs font-semibold text-emerald-700 mt-2">✓ Resolución: ${inc.accionTomada}</p>` : ''}
                </div>

                <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
                    <button onclick="abrirEvidenciaIncidencia('${inc.id}')" class="text-xs font-semibold text-blue-700 hover:text-blue-900 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition">
                        📷 Ver evidencia
                    </button>
                    ${pendiente ? `
                        <div class="flex flex-wrap gap-1.5">
                            <button onclick="resolverIncidencia('${inc.id}', 'Reintento autorizado para mañana')" class="text-xs font-semibold bg-blue-800 hover:bg-blue-900 text-white px-3 py-1.5 rounded-lg transition">
                                Autorizar reintento
                            </button>
                            <button onclick="resolverIncidencia('${inc.id}', 'Pin GPS corregido y reasignado')" class="text-xs font-semibold bg-orange-500 hover:bg-orange-600 text-white px-3 py-1.5 rounded-lg transition">
                                Corregir GPS
                            </button>
                        </div>
                    ` : `<span class="text-[11px] text-slate-400">Cerrada • ${inc.hora}</span>`}
                </div>
            </div>
        `;
    }).join('');
}

window.resolverIncidencia = function (incId, accion) {
    const inc = state.data.incidencias.find(i => i.id === incId);
    if (!inc) return;
    inc.estatus = 'RESUELTA';
    inc.accionTomada = accion;
    guardarEstado();
    renderTodo();
    mostrarToast(`Incidencia ${inc.id} resuelta: ${accion}`, 'success');
};

// --- Portal Cliente ---
function renderPortalCliente() {
    const paradas = obtenerParadasFiltradas();
    const exitosas = paradas.filter(p => p.estatus === 'ENTREGADA');
    const reintentos = state.data.incidencias.filter(i => state.sede === 'TODAS' || i.sede === state.sede);

    document.getElementById('portalCountExito').textContent = exitosas.length;
    document.getElementById('portalCountReintentos').textContent = reintentos.length;

    document.getElementById('portalListaExitosas').innerHTML = exitosas.map(p => `
        <div class="p-4 flex items-center justify-between gap-3 hover:bg-slate-50">
            <div>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-extrabold text-slate-900">${p.guia}</span>
                    <span class="text-xs font-semibold text-slate-700">${p.cliente}</span>
                </div>
                <p class="text-xs text-slate-500 mt-0.5">${p.producto} • Recibió: ${p.firma || 'Titular'} (${p.hora})</p>
            </div>
            <button onclick="abrirEvidenciaPorGuia('${p.guia}')" class="text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg shrink-0">
                Ver evidencia
            </button>
        </div>
    `).join('') || '<p class="p-4 text-xs text-slate-500">Sin entregas completadas en este filtro.</p>';

    document.getElementById('portalListaReintentos').innerHTML = reintentos.map(inc => `
        <div class="p-4 flex items-center justify-between gap-3 hover:bg-slate-50">
            <div>
                <div class="flex items-center gap-2">
                    <span class="text-xs font-extrabold text-slate-900">${inc.guia}</span>
                    <span class="text-[11px] font-bold text-orange-700 bg-orange-50 px-2 py-0.5 rounded-full">${inc.motivo}</span>
                </div>
                <p class="text-xs text-slate-500 mt-0.5">${inc.cliente} • Intento #${inc.intentos} (${inc.estatus})</p>
            </div>
            <button onclick="abrirEvidenciaIncidencia('${inc.id}')" class="text-xs font-semibold text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-1.5 rounded-lg shrink-0">
                Ver fachada
            </button>
        </div>
    `).join('') || '<p class="p-4 text-xs text-slate-500">Sin reintentos en este filtro.</p>';
}

// --- Visor de Evidencias ---
window.abrirEvidenciaPorGuia = function (guia) {
    const p = obtenerParadasFiltradas().find(x => x.guia === guia) ||
        state.data.rutas.flatMap(r => r.paradas).find(x => x.guia === guia);
    if (!p) return;

    document.getElementById('modalEvTitulo').textContent = `Evidencia • ${p.guia}`;
    document.getElementById('modalEvSub').textContent = `${p.cliente} — ${p.producto}`;
    document.getElementById('modalEvImagen').innerHTML = generarEvidenciaSVG(p.evidenciaTipo || 'ENTREGADA', p.guia, p.cliente, p.hora);
    document.getElementById('modalEvDetalles').innerHTML = `
        <div><span class="text-slate-500 block">Estatus</span><strong class="text-slate-900">${p.estatus}</strong></div>
        <div><span class="text-slate-500 block">Hora de captura</span><strong class="text-slate-900">${p.hora}</strong></div>
        <div><span class="text-slate-500 block">Firma / Recepción</span><strong class="text-slate-900">${p.firma || 'Sin firma (incidencia)'}</strong></div>
        <div><span class="text-slate-500 block">Notas</span><strong class="text-slate-900">${p.notas}</strong></div>
    `;
    toggleModal('modalEvidencia', true);
};

window.abrirEvidenciaIncidencia = function (incId) {
    const inc = state.data.incidencias.find(i => i.id === incId);
    if (!inc) return;

    document.getElementById('modalEvTitulo').textContent = `Evidencia de Incidencia • ${inc.guia}`;
    document.getElementById('modalEvSub').textContent = `${inc.motivo} — ${inc.cliente}`;
    document.getElementById('modalEvImagen').innerHTML = generarEvidenciaSVG('INCIDENCIA', inc.guia, inc.cliente, inc.hora);
    document.getElementById('modalEvDetalles').innerHTML = `
        <div><span class="text-slate-500 block">Motivo</span><strong class="text-orange-700">${inc.motivo}</strong></div>
        <div><span class="text-slate-500 block">Operador</span><strong class="text-slate-900">${inc.operador}</strong></div>
        <div class="col-span-2"><span class="text-slate-500 block">Observaciones</span><strong class="text-slate-900">${inc.detalle}</strong></div>
    `;
    toggleModal('modalEvidencia', true);
};

// --- Exportación Real a Excel (.xlsx) ---
function exportarExcel(tipo) {
    if (typeof XLSX === 'undefined') {
        mostrarToast('No se pudo cargar la librería de Excel.', 'warning');
        return;
    }

    const wb = XLSX.utils.book_new();
    const paradas = obtenerParadasFiltradas().map(p => ({
        Guia: p.guia,
        Sede: p.sede,
        Cliente: p.cliente,
        Articulo: p.producto,
        Volumen_m3: p.volumenM3,
        Direccion: p.direccion,
        Operador: p.operador,
        Estatus: p.estatus,
        Hora: p.hora
    }));

    const incidencias = obtenerIncidenciasFiltradas().map(i => ({
        Folio_Incidencia: i.id,
        Guia: i.guia,
        Sede: i.sede,
        Cliente: i.cliente,
        Motivo: i.motivo,
        Estatus: i.estatus,
        Resolucion: i.accionTomada || 'Pendiente'
    }));

    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(paradas), 'Entregas_y_Rutas');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(incidencias), 'Incidencias');

    const nombre = tipo === 'portal'
        ? `RENO_Corte_Cliente_${state.sede}_${state.periodo}.xlsx`
        : `RENO_Reporte_Gerencial_${state.sede}_${state.periodo}.xlsx`;

    XLSX.writeFile(wb, nombre);
    mostrarToast(`Archivo Excel generado: ${nombre}`, 'success');
}
