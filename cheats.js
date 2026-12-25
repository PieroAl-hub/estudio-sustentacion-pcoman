window.PCOMANCHEATS = [
  {
    title: 'Diagnóstico en cifras',
    items: [
      ['Ciclo previo', '210 min (3.5 h) por solicitud'],
      ['Ciclo con PCOMAN 2.0', '137 min (2.28 h) · reducción de 34.8 %'],
      ['Eficiencia', '54.8 % → 78.1 % (+23.3 puntos porcentuales)'],
      ['Tiempo NVA', '95 → 30 min (−68.4 %)'],
      ['Ahorro por solicitud', '73 minutos'],
      ['Carga mensual', '120 solicitudes · 146 h-hombre/mes liberadas'],
      ['Situación previa', '12 % de equipos fuera de servicio · 25 % de órdenes con observaciones o datos duplicados'],
      ['Sobrecostos', 'S/ 1,200/mes en compras de emergencia · 40 h/mes en transcripción y retrabajo'],
      ['PCOMAN 2.8', '1999 · FoxPro 2.6 de 16 bits · archivos locales .DBF/.CDX']
    ]
  },
  {
    title: 'DAP, Pareto y priorización',
    items: [
      ['DAP actual', '12 actividades · 8 NVA · 3 registros manuales · 210 min'],
      ['DAP mejorado', '11 actividades · 3 NVA · 0 registros manuales · 137 min'],
      ['DAP mejorado por símbolo', '6 O (72 min) · 1 T (10 min) · 1 E (15 min) · 3 I (40 min) · 0 A'],
      ['Fórmula de eficiencia', 'E = (TVA / TT) × 100 → 115/210 = 54.8 %; 107/137 = 78.1 %'],
      ['Pareto de causas raíz', '4 de 6 causas concentran el 85 %'],
      ['Las cuatro causas', 'PCOMAN obsoleto 30 % · registro manual 25 % · ausencia de QR 18 % · preventivo sin automatización 12 %'],
      ['Causas restantes', 'Ausencia de indicadores 9 % · limitaciones de conectividad 6 %'],
      ['Matriz de priorización', 'Impacto + frecuencia + factibilidad (escala 1–5). Alta ≥ 12; media 9–11; baja ≤ 8. Puntajes: 14, 14, 12 y 12.'],
      ['No confundir', '74 % = 4 problemas de la encuesta inicial. 85 % = 4 causas raíz del Pareto. Son dos niveles de análisis.']
    ],
    callout: 'El DAP actual tiene 115 min VA de 210 → 54.8 %. El mejorado tiene 107 min VA de 137 → 78.1 %.'
  },
  {
    title: 'Tecnología, migración y demo',
    items: [
      ['Qué es PCOMAN 2.0', 'Sistema web multiplataforma de gestión del mantenimiento preventivo y correctivo'],
      ['Cliente', 'React 18 + TypeScript + Vite'],
      ['Servidor', 'PostgreSQL 17 en Supabase · API RESTful · JWT/bcrypt · RLS · auditoría'],
      ['Migración', '13 tablas históricas de FoxPro extraídas y limpiadas con Python → 38 tablas relacionales'],
      ['Módulos', '18 módulos web: órdenes, inventario, QR, preventivos, repuestos, garantías y reportes'],
      ['Etiqueta QR', 'Polipropileno + laminado UV/antimicrobiano. Identificador único no invasivo; no da acceso sin login.'],
      ['Alertas', 'Correo (SMTP) y SMS para preventivos próximos, asignaciones y stock bajo'],
      ['Datos de la demo', '154 equipos · Dashboard · Inventario/QR · Hoja de vida. Código H.S.T- EQ. BIO-00001; autoclave BIO-00060.'],
      ['Contingencia', 'Cortes de red o energía → formatos físicos de respaldo y regularización posterior; celulares con datos móviles.']
    ]
  },
  {
    title: 'Plan, alcance y seguimiento',
    flow: [
      'Fase 1 — Preparación y migración: 13 tablas de FoxPro 2.6 → 38 tablas en PostgreSQL 17 (Supabase).',
      'Fase 2 — Desarrollo y despliegue: 18 módulos web, control por roles y alertas automáticas.',
      'Fase 3 — Integración física-digital: inventario en campo, etiquetado QR y stock de repuestos.',
      'Fase 4 — Validación y producción: marcha blanca, pruebas de escaneo y alertas, capacitación.'
    ],
    items: [
      ['Alcance', 'Solicitudes, OTM, equipos y fichas técnicas, QR, programación preventiva, repuestos, notificaciones y reportes.'],
      ['Fuera de alcance inicial', 'Integración con historias clínicas, compras y contrataciones, facturación y autenticación de doble factor (2FA).'],
      ['Metas de seguimiento', 'Tiempo ≤ 140 min · eficiencia ≥ 75 % · OTM a tiempo ≥ 90 % · equipos con QR ≥ 90 % · preventivos ≥ 90 % · disponibilidad ≥ 95 % · satisfacción ≥ 80 %.'],
      ['Consideraciones', 'Técnicas: backups, roles, trazabilidad e indicadores. Operativas: contingencia manual, bioseguridad y EPP. Ambientales: cero papel.'],
      ['Sostenibilidad', 'Responsable TI · backups diarios verificados · QR obligatorio en altas · capacitación semestral · revisión mensual de indicadores · Fase 2 predictiva.']
    ]
  },
  {
    title: 'Economía del proyecto',
    items: [
      ['Inversión total', 'S/ 2,043.10 = directa S/ 1,783.90 + otros/indirectos S/ 259.20'],
      ['Ahorro mensual', 'S/ 2,137.00 = 146 h × S/ 12 (S/ 1,752) + papelería S/ 85 + compras de emergencia S/ 300'],
      ['Beneficio anual', 'S/ 25,644.00 (S/ 2,137 × 12)'],
      ['Costo operativo', 'S/ 540.00/año (S/ 45/mes) por servicios en la nube'],
      ['B/C sobre inversión inicial', 'S/ 25,644.00 / S/ 2,043.10 = 12.55 → S/ 11.55 de ganancia neta anual por S/ 1 invertido'],
      ['B/C integral', 'S/ 25,644.00 / S/ 2,583.10 = 9.93 → S/ 8.93 de ganancia neta anual por S/ 1 invertido'],
      ['PRI', 'S/ 2,043.10 / (S/ 2,137.00/mes) = 0.96 meses ≈ 29 días calendario'],
      ['Flujo neto acumulado a 12 meses', 'S/ 23,060.90']
    ],
    callout: 'B/C mayor que 1 y PRI menor que el horizonte anual: proyecto técnica y económicamente viable.'
  },
  {
    title: 'Preguntas trampa del jurado',
    items: [
      ['¿El QR da acceso?', 'No. Solo identifica el equipo; el sistema exige autenticación, roles y RLS.'],
      ['¿Y si se cae internet o la luz?', 'Plan de contingencia con formatos físicos que luego se regularizan; también se puede operar desde celulares con datos.'],
      ['¿Por qué 12.55 y 9.93?', '12.55 usa solo la inversión inicial; 9.93 suma los S/ 540 de operación anual.'],
      ['¿74 % o 85 %?', '74 %: 4 problemas de la encuesta. 85 %: 4 causas raíz del Pareto.'],
      ['¿Por qué QR y no sensores?', 'Los equipos tienen electrónica cerrada de fábrica; el QR es no invasivo y preserva garantías y seguridad clínica.'],
      ['¿Qué queda fuera?', 'Historias clínicas, compras y contrataciones, facturación y 2FA.'],
      ['¿Cómo se calcula la eficiencia?', 'E = (TVA / TT) × 100: 115/210 = 54.8 %; 107/137 = 78.1 %.'],
      ['¿Cómo se protege la información?', 'JWT + bcrypt, roles, políticas RLS, auditoría y respaldos automáticos diarios.']
    ]
  },
  {
    title: 'Reparto y cierre',
    items: [
      ['Bloque 1', 'Expositor A · diapositivas 1–7 · ~9 min: empresa, problema, objetivos, marco teórico, DAP y Pareto.'],
      ['Bloque 2', 'Expositor B · diapositivas 8–15 · ~11 min: plan, demo en vivo, consideraciones, costos, conclusiones y cierre.'],
      ['Demo · diapositiva 9', 'Abrir pestaña con sesión iniciada · Dashboard (154 equipos) · Equipos/QR · Hoja de vida del autoclave BIO-00060 · imprimir etiqueta · volver.'],
      ['Cierre', 'Conclusiones, recomendaciones, agradecimiento y disposición a preguntas del jurado.']
    ],
    callout: 'Ambos integrantes deben dominar todo el documento: el jurado puede preguntar a cualquiera.'
  }
];
