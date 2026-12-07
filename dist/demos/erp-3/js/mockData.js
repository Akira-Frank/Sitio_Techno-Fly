window.FORJA_INITIAL_DATA = {
    lines: [
        {
            id: "L-01",
            name: "Línea 01 • Inyección Alta Presión",
            plant: "QRO",
            plantLabel: "Planta Querétaro",
            status: "OPERANDO",
            order: "OP-2026-4410",
            sku: "CARCASA-AL-420",
            lot: "LOT-QRO-8841",
            operator: "M. Hernández",
            produced: 1420,
            target: 1600,
            scrap: 18,
            availability: 94.2,
            performance: 91.5,
            quality: 98.7,
            cycleSec: 28
        },
        {
            id: "L-02",
            name: "Línea 02 • Mecanizado CNC 5 Ejes",
            plant: "QRO",
            plantLabel: "Planta Querétaro",
            status: "ALERTA_SCRAP",
            order: "OP-2026-4412",
            sku: "EJE-TRANS-90B",
            lot: "LOT-QRO-8845",
            operator: "R. Villalobos",
            produced: 890,
            target: 1100,
            scrap: 47,
            availability: 88.0,
            performance: 86.4,
            quality: 94.7,
            cycleSec: 42
        },
        {
            id: "L-03",
            name: "Línea 03 • Ensamble Electromecánico",
            plant: "MTY",
            plantLabel: "Planta Monterrey",
            status: "OPERANDO",
            order: "OP-2026-4418",
            sku: "MOD-VALV-110",
            lot: "LOT-MTY-5520",
            operator: "A. Garza",
            produced: 2150,
            target: 2400,
            scrap: 21,
            availability: 96.1,
            performance: 93.8,
            quality: 99.0,
            cycleSec: 19
        },
        {
            id: "L-04",
            name: "Línea 04 • Estampado Progresivo",
            plant: "MTY",
            plantLabel: "Planta Monterrey",
            status: "CAMBIO_FORMATO",
            order: "OP-2026-4421",
            sku: "BRKT-IND-77",
            lot: "LOT-MTY-5524",
            operator: "L. Morales",
            produced: 640,
            target: 1200,
            scrap: 9,
            availability: 79.5,
            performance: 89.0,
            quality: 98.6,
            cycleSec: 15
        }
    ],

    lots: [
        {
            id: "LOT-QRO-8841",
            sku: "CARCASA-AL-420",
            plant: "QRO",
            status: "LIBERADO",
            qty: "1,420 pzas",
            rawMaterial: {
                code: "MP-AL380-991",
                supplier: "Aluminios del Bajío S.A.",
                cert: "CERT-COA-2026-119",
                received: "04 Dic 07:15"
            },
            production: {
                line: "Línea 01 • Inyección",
                shift: "Turno 1 (M. Hernández)",
                temp: "672 °C • Presión 840 bar",
                order: "OP-2026-4410"
            },
            quality: {
                inspector: "Ing. C. Domínguez",
                result: "Aprobado (98.7% OK)",
                defectRate: "1.3% scrap dimensional",
                timestamp: "Hoy 11:40"
            },
            shipment: {
                order: "EMB-90214",
                customer: "Tier-1 Automotriz Bajío",
                dock: "Andén 03 • En preparación",
                eta: "Hoy 17:00"
            }
        },
        {
            id: "LOT-QRO-8845",
            sku: "EJE-TRANS-90B",
            plant: "QRO",
            status: "EN_CUARENTENA",
            qty: "890 pzas",
            rawMaterial: {
                code: "MP-AC4140-402",
                supplier: "Aceros Especiales MX",
                cert: "CERT-COA-2026-104",
                received: "03 Dic 14:30"
            },
            production: {
                line: "Línea 02 • Mecanizado CNC",
                shift: "Turno 1 (R. Villalobos)",
                temp: "Desviación herramienta +0.08 mm",
                order: "OP-2026-4412"
            },
            quality: {
                inspector: "Ing. P. Salgado",
                result: "Retenido (5.3% scrap)",
                defectRate: "Tolerancia fuera de rango",
                timestamp: "Hoy 12:18"
            },
            shipment: {
                order: "EMB-90219",
                customer: "Maquinaria Industrial del Centro",
                dock: "Bloqueado por Calidad",
                eta: "Reprogramado"
            }
        },
        {
            id: "LOT-MTY-5520",
            sku: "MOD-VALV-110",
            plant: "MTY",
            status: "EMBARCADO",
            qty: "2,150 pzas",
            rawMaterial: {
                code: "MP-LAT360-771",
                supplier: "Metales Regiomontanos",
                cert: "CERT-COA-2026-212",
                received: "02 Dic 09:05"
            },
            production: {
                line: "Línea 03 • Ensamble",
                shift: "Turno 1 (A. Garza)",
                temp: "Torque verificado 100%",
                order: "OP-2026-4418"
            },
            quality: {
                inspector: "Ing. F. Treviño",
                result: "Aprobado (99.0% OK)",
                defectRate: "0.97% retrabajo menor",
                timestamp: "Hoy 10:05"
            },
            shipment: {
                order: "EMB-90198",
                customer: "Exportación Texas Hub",
                dock: "Despachado • Guía RENO-448",
                eta: "Entregado"
            }
        }
    ],

    alerts: [
        {
            id: "INC-301",
            time: "12:18",
            line: "L-02",
            plant: "QRO",
            type: "CALIDAD",
            severity: "ALTA",
            title: "Desviación dimensional en CNC 5 Ejes (+0.08 mm)",
            detail: "Scrap superó umbral del 3.5% en lote LOT-QRO-8845. Se sugiere cambio de inserto.",
            status: "ABIERTA"
        },
        {
            id: "INC-302",
            time: "11:42",
            line: "L-04",
            plant: "MTY",
            type: "PARO",
            severity: "MEDIA",
            title: "Cambio de troquel excede tiempo SMED (+14 min)",
            detail: "Ajuste de alimentador en Línea 04. Mantenimiento asistiendo en piso.",
            status: "ABIERTA"
        },
        {
            id: "INC-303",
            time: "10:15",
            line: "L-01",
            plant: "QRO",
            type: "MANTENIMIENTO",
            severity: "BAJA",
            title: "Temperatura de molde cercana a límite superior",
            detail: "Sensor PLC-01 reportó 678 °C. Enfriamiento compensado automáticamente.",
            status: "RESUELTA"
        }
    ],

    events: [
        { time: "12:24:10", source: "MES-PISO", type: "PRODUCTION_TICK", payload: "L-03 +25 pzas OK • LOT-MTY-5520" },
        { time: "12:18:04", source: "CALIDAD", type: "LOT_QUARANTINE", payload: "LOT-QRO-8845 retenido automáticamente (scrap 5.3%)" },
        { time: "12:17:52", source: "PLC-L02", type: "THRESHOLD_ALERT", payload: "Desviación dimensional +0.08 mm detectada en CNC" },
        { time: "11:42:30", source: "MES-PISO", type: "CHANGEOVER_DELAY", payload: "L-04 cambio de formato > 20 min (alerta SMED)" },
        { time: "10:05:12", source: "ERP-SYNC", type: "SHIPMENT_RELEASED", payload: "EMB-90198 sincronizado con WMS y guía logística" }
    ],

    stoppageCauses: [
        { label: "Cambio de formato", minutes: 48 },
        { label: "Ajuste dimensional", minutes: 34 },
        { label: "Falta de material", minutes: 22 },
        { label: "Micro-paros sensor", minutes: 19 },
        { label: "Mantto. preventivo", minutes: 14 }
    ]
};
