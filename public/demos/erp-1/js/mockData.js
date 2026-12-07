// ============================================================================
// TECHNO-FLY LOGISTICS | RENO DEMO COMERCIAL (DATOS 100% FICTICIOS)
// Sin Backend ni Base de Datos — Listo para despliegue estático
// ============================================================================

const RENO_MOCK_INITIAL = {
    sedes: {
        TODAS: {
            id: 'TODAS',
            nombre: 'Consolidado Nacional',
            tipo: 'MULTI_SEDE',
            capacidadM3: 1080,
            ocupadoM3: 786,
            center: [22.8, -100.8],
            zoom: 5
        },
        MTY: {
            id: 'MTY',
            nombre: 'Hub Monterrey',
            tipo: 'BODEGA_PROPIA',
            capacidadM3: 540,
            ocupadoM3: 418,
            center: [25.6751, -100.3185],
            zoom: 12
        },
        GDL: {
            id: 'GDL',
            nombre: 'Hub Guadalajara',
            tipo: 'BODEGA_PROPIA',
            capacidadM3: 540,
            ocupadoM3: 368,
            center: [20.6736, -103.344],
            zoom: 12
        },
        DIRECTA: {
            id: 'DIRECTA',
            nombre: 'CDMX Recolección Directa',
            tipo: 'RECOLECCION_DIRECTA',
            capacidadM3: 0,
            ocupadoM3: 0,
            center: [19.4194, -99.1631],
            zoom: 12
        }
    },

    // Multiplicadores realistas por periodo (DIA, SEMANA, MES)
    periodos: {
        DIA: {
            label: 'Hoy (Corte en vivo)',
            factor: 1,
            tendenciaLabels: ['08:00', '10:00', '12:00', '14:00', '16:00', '18:00'],
            entregasBase: [18, 34, 46, 52, 41, 29],
            reintentosBase: [1, 2, 2, 3, 2, 1],
            slaBase: [94.7, 94.4, 95.8, 94.5, 95.3, 96.7]
        },
        SEMANA: {
            label: 'Últimos 7 días',
            factor: 6.4,
            tendenciaLabels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
            entregasBase: [195, 218, 224, 210, 248, 172],
            reintentosBase: [10, 11, 9, 12, 11, 8],
            slaBase: [95.1, 95.2, 96.1, 94.6, 95.8, 95.6]
        },
        MES: {
            label: 'Últimos 30 días',
            factor: 26,
            tendenciaLabels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4'],
            entregasBase: [1180, 1295, 1340, 1412],
            reintentosBase: [64, 58, 52, 49],
            slaBase: [94.8, 95.7, 96.3, 96.6]
        }
    },

    operadores: [
        { id: 'OP-01', nombre: 'Carlos Mendoza', sede: 'MTY', unidad: 'TF-MTY-104', entregas: 38, sla: 97.4, km: 142 },
        { id: 'OP-02', nombre: 'Roberto Salinas', sede: 'MTY', unidad: 'TF-MTY-108', entregas: 33, sla: 94.1, km: 168 },
        { id: 'OP-03', nombre: 'Luis Fernando Ortiz', sede: 'GDL', unidad: 'TF-GDL-201', entregas: 36, sla: 96.8, km: 131 },
        { id: 'OP-04', nombre: 'Miguel Ángel Vega', sede: 'GDL', unidad: 'TF-GDL-205', entregas: 29, sla: 93.5, km: 155 },
        { id: 'OP-05', nombre: 'Javier Domínguez', sede: 'DIRECTA', unidad: 'TF-CDX-302', entregas: 42, sla: 95.9, km: 119 },
        { id: 'OP-06', nombre: 'Héctor Ramírez', sede: 'DIRECTA', unidad: 'TF-CDX-309', entregas: 31, sla: 94.8, km: 127 }
    ],

    rutas: [
        {
            id: 'RUT-MTY-01',
            sede: 'MTY',
            unidad: 'TF-MTY-104 (Sprinter 3.5T)',
            operador: 'Carlos Mendoza',
            modo: 'BODEGA_PROPIA',
            kmSalida: 48210,
            kmActual: 48296,
            origen: [25.7165, -100.2812],
            paradas: [
                {
                    id: 'P-101', guia: 'RN-88410', cliente: 'Mariana Garza Treviño', tienda: 'Tienda Horizonte Valle',
                    producto: 'Sala Modular 3 Piezas Gris', volumenM3: 1.85,
                    direccion: 'Av. Vasconcelos 345, Col. Del Valle, San Pedro', cp: '66220',
                    estatus: 'ENTREGADA', hora: '09:42', coords: [25.6573, -100.3694],
                    evidenciaTipo: 'ENTREGADA', firma: 'M. Garza T.', notas: 'Recibido en puerta principal sin contratiempos.'
                },
                {
                    id: 'P-102', guia: 'RN-88414', cliente: 'Alejandro Elizondo', tienda: 'Tienda Horizonte Cumbres',
                    producto: 'Refrigerador Duplex Inverter 26 ft', volumenM3: 1.42,
                    direccion: 'Paseo de los Leones 1820, Cumbres 2do Sector', cp: '64610',
                    estatus: 'ENTREGADA', hora: '11:05', coords: [25.7089, -100.3712],
                    evidenciaTipo: 'ENTREGADA', firma: 'A. Elizondo', notas: 'Instalación básica verificada.'
                },
                {
                    id: 'P-103', guia: 'RN-88419', cliente: 'Sofía Cantú Villarreal', tienda: 'Tienda Horizonte Valle',
                    producto: 'Comedor 6 Sillas Roble', volumenM3: 2.10,
                    direccion: 'Calzada San Pedro 412, Miravalle', cp: '64660',
                    estatus: 'EN_CAMINO', hora: 'ETA 13:15', coords: [25.6725, -100.3540],
                    evidenciaTipo: null, firma: null, notas: 'Cliente confirmó recepción telefónica.'
                },
                {
                    id: 'P-104', guia: 'RN-88422', cliente: 'Eduardo Lozano', tienda: 'Tienda Horizonte Centro',
                    producto: 'Pantalla OLED 65" 4K', volumenM3: 0.35,
                    direccion: 'Av. Eugenio Garza Sada 2501, Tecnológico', cp: '64700',
                    estatus: 'PENDIENTE', hora: 'ETA 14:30', coords: [25.6514, -100.2895],
                    evidenciaTipo: null, firma: null, notas: 'Llamar 15 minutos antes.'
                }
            ]
        },
        {
            id: 'RUT-GDL-02',
            sede: 'GDL',
            unidad: 'TF-GDL-201 (Isuzu ELF 400)',
            operador: 'Luis Fernando Ortiz',
            modo: 'BODEGA_PROPIA',
            kmSalida: 61900,
            kmActual: 61982,
            origen: [20.6211, -103.3321],
            paradas: [
                {
                    id: 'P-201', guia: 'RN-90201', cliente: 'Valeria Morales Navarro', tienda: 'Tienda Horizonte Andares',
                    producto: 'Lavadora Carga Frontal 22 kg', volumenM3: 0.78,
                    direccion: 'Blvd. Puerta de Hierro 4965, Zapopan', cp: '45116',
                    estatus: 'ENTREGADA', hora: '10:12', coords: [20.7089, -103.4126],
                    evidenciaTipo: 'ENTREGADA', firma: 'V. Morales', notas: 'Entregado en área de servicio.'
                },
                {
                    id: 'P-202', guia: 'RN-90205', cliente: 'Jorge Herrera Padilla', tienda: 'Tienda Horizonte Patria',
                    producto: 'Colchón King Size Ortopédico', volumenM3: 1.65,
                    direccion: 'Av. Providencia 2840, Col. Providencia', cp: '44630',
                    estatus: 'INCIDENCIA', hora: '11:48', coords: [20.6967, -103.3854],
                    evidenciaTipo: 'INCIDENCIA', firma: null, notas: 'Cliente ausente tras 20 min de espera.'
                },
                {
                    id: 'P-203', guia: 'RN-90209', cliente: 'Paola Jiménez Ruiz', tienda: 'Tienda Horizonte Andares',
                    producto: 'Escritorio Ejecutivo + Silla', volumenM3: 0.92,
                    direccion: 'Av. Vallarta 3233, Vallarta Poniente', cp: '44110',
                    estatus: 'EN_CAMINO', hora: 'ETA 13:40', coords: [20.6749, -103.3931],
                    evidenciaTipo: null, firma: null, notas: 'Edificio corporativo, acceso por sótano.'
                }
            ]
        },
        {
            id: 'RUT-CDX-03',
            sede: 'DIRECTA',
            unidad: 'TF-CDX-302 (Sprinter Larga)',
            operador: 'Javier Domínguez',
            modo: 'RECOLECCION_DIRECTA',
            kmSalida: 33410,
            kmActual: 33478,
            origen: [19.4326, -99.1945],
            paradas: [
                {
                    id: 'P-301', guia: 'RN-77501', cliente: 'Ricardo Álvarez Soto', tienda: 'Andén Directo Polanco',
                    producto: 'Cava de Vinos 48 Botellas', volumenM3: 0.65,
                    direccion: 'Av. Presidente Masaryk 214, Polanco', cp: '11560',
                    estatus: 'ENTREGADA', hora: '10:25', coords: [19.4316, -99.1912],
                    evidenciaTipo: 'ENTREGADA', firma: 'R. Álvarez', notas: 'Entrega directa desde andén.'
                },
                {
                    id: 'P-302', guia: 'RN-77508', cliente: 'Fernanda Castillo León', tienda: 'Andén Directo Santa Fe',
                    producto: 'Recámara Queen 4 Piezas', volumenM3: 2.30,
                    direccion: 'Av. Santa Fe 482, Cuajimalpa', cp: '05348',
                    estatus: 'INCIDENCIA', hora: '12:10', coords: [19.3662, -99.2618],
                    evidenciaTipo: 'INCIDENCIA', firma: null, notas: 'Restricción de horario en caseta de vigilancia.'
                },
                {
                    id: 'P-303', guia: 'RN-77512', cliente: 'Andrés Salgado Ponce', tienda: 'Andén Directo Roma',
                    producto: 'Estufa 6 Quemadores Acero', volumenM3: 0.88,
                    direccion: 'Álvaro Obregón 158, Roma Norte', cp: '06700',
                    estatus: 'EN_CAMINO', hora: 'ETA 13:55', coords: [19.4178, -99.1623],
                    evidenciaTipo: null, firma: null, notas: 'Recepción confirmada por WhatsApp.'
                }
            ]
        }
    ],

    incidencias: [
        {
            id: 'INC-401',
            guia: 'RN-90205',
            sede: 'GDL',
            cliente: 'Jorge Herrera Padilla',
            operador: 'Luis Fernando Ortiz',
            producto: 'Colchón King Size Ortopédico',
            motivo: 'Cliente ausente',
            prioridad: 'ALTA',
            estatus: 'PENDIENTE',
            hora: 'Hoy 11:48',
            intentos: 1,
            direccion: 'Av. Providencia 2840, Col. Providencia, Guadalajara',
            detalle: 'Se realizaron 3 llamadas y espera de 20 minutos. Se adjunta foto de fachada y aviso dejado en buzón.',
            accionTomada: null
        },
        {
            id: 'INC-402',
            guia: 'RN-77508',
            sede: 'DIRECTA',
            cliente: 'Fernanda Castillo León',
            operador: 'Javier Domínguez',
            producto: 'Recámara Queen 4 Piezas',
            motivo: 'Zona / acceso restringido',
            prioridad: 'MEDIA',
            estatus: 'PENDIENTE',
            hora: 'Hoy 12:10',
            intentos: 1,
            direccion: 'Av. Santa Fe 482, Cuajimalpa, CDMX',
            detalle: 'Administración del condominio solo permite descarga de muebles de 14:00 a 17:00 hrs.',
            accionTomada: null
        },
        {
            id: 'INC-403',
            guia: 'RN-88392',
            sede: 'MTY',
            cliente: 'Gabriela Morales Reyes',
            operador: 'Roberto Salinas',
            producto: 'Comedor 8 Sillas Nogal',
            motivo: 'Dirección incompleta',
            prioridad: 'ALTA',
            estatus: 'PENDIENTE',
            hora: 'Hoy 10:15',
            intentos: 2,
            direccion: 'Carretera Nacional Km 265, sin número exterior, Monterrey',
            detalle: 'Falta número de lote y referencia de privada. Se requiere validar pin GPS con el cliente.',
            accionTomada: null
        },
        {
            id: 'INC-404',
            guia: 'RN-88370',
            sede: 'MTY',
            cliente: 'Daniela Ortiz Campos',
            operador: 'Carlos Mendoza',
            producto: 'Microondas Empotrable 1.6 ft',
            motivo: 'Empaque con golpe menor',
            prioridad: 'BAJA',
            estatus: 'RESUELTA',
            hora: 'Ayer 17:20',
            intentos: 1,
            direccion: 'Av. Alfonso Reyes 901, Contry, Monterrey',
            detalle: 'Se verificó producto intacto al abrir caja en presencia del cliente. Cliente firmó de conformidad.',
            accionTomada: 'Autorizado y entregado en sitio'
        }
    ],

    motivosPareto: {
        'Cliente ausente': 42,
        'Dirección incompleta': 24,
        'Zona / acceso restringido': 17,
        'Reprogramado por cliente': 11,
        'Empaque dañado': 6
    }
};

// Generador de evidencias SVG nítidas y 100% offline (cero enlaces rotos)
function generarEvidenciaSVG(tipo, guia, cliente, hora) {
    const esExito = tipo === 'ENTREGADA';
    const bg1 = esExito ? '#0f172a' : '#7c2d12';
    const bg2 = esExito ? '#1e40af' : '#ea580c';
    const badgeColor = esExito ? '#10b981' : '#f97316';
    const badgeText = esExito ? 'ENTREGA VERIFICADA' : 'EVIDENCIA DE INCIDENCIA';

    return `
        <svg viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg" class="w-full h-auto rounded-lg border border-slate-200">
            <defs>
                <linearGradient id="g_${guia}" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stop-color="${bg1}"/>
                    <stop offset="100%" stop-color="${bg2}"/>
                </linearGradient>
            </defs>
            <rect width="640" height="360" fill="url(#g_${guia})"/>
            <rect x="24" y="24" width="592" height="312" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)"/>
            <rect x="44" y="44" width="195" height="30" rx="15" fill="${badgeColor}"/>
            <text x="141" y="64" fill="#ffffff" font-family="Inter, sans-serif" font-size="12" font-weight="700" text-anchor="middle">${badgeText}</text>
            <text x="596" y="64" fill="rgba(255,255,255,0.85)" font-family="Inter, sans-serif" font-size="12" text-anchor="end">GPS VERIFICADO • ${hora}</text>

            <!-- Ilustración minimalista de paquete / fachada -->
            <g transform="translate(260, 105)">
                <rect x="0" y="15" width="120" height="90" rx="10" fill="rgba(255,255,255,0.16)" stroke="#ffffff" stroke-width="2.5"/>
                <line x1="0" y1="45" x2="120" y2="45" stroke="#ffffff" stroke-width="2"/>
                <line x1="60" y1="15" x2="60" y2="105" stroke="#ffffff" stroke-width="2"/>
                ${esExito
                    ? '<circle cx="105" cy="95" r="20" fill="#10b981"/><path d="M96 95 l6 6 l12 -12" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/>'
                    : '<circle cx="105" cy="95" r="20" fill="#f97316"/><text x="105" y="102" fill="#fff" font-size="22" font-weight="800" text-anchor="middle">!</text>'
                }
            </g>

            <rect x="44" y="242" width="552" height="72" rx="10" fill="rgba(15,23,42,0.55)"/>
            <text x="62" y="268" fill="#93c5fd" font-family="Inter, sans-serif" font-size="11" font-weight="700">GUÍA / LPN: ${guia}</text>
            <text x="62" y="290" fill="#ffffff" font-family="Inter, sans-serif" font-size="15" font-weight="600">${cliente}</text>
            <text x="62" y="306" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11">Captura fotográfica de respaldo • Demo Comercial RENO</text>
        </svg>
    `;
}
