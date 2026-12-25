window.PCOMANEXTRAQA = [
  {
    n: 8,
    q: '¿Cómo priorizaron las causas raíz?',
    a: 'Con una matriz de factores cualitativos: **impacto**, **frecuencia** y **factibilidad**, cada criterio de 1 a 5. La prioridad es alta con puntaje ≥ 12, media entre 9 y 11, y baja ≤ 8. Las cuatro causas altas fueron: PCOMAN obsoleto (14), registro manual (14), ausencia de QR (12) y preventivos sin generación automática (12).'
  },
  {
    n: 9,
    q: '¿Cómo se calcula la eficiencia del proceso?',
    a: 'Con **E = (TVA / TT) × 100**: tiempo que agrega valor entre tiempo total. En el proceso actual: 115 / 210 = **54.8 %**. En el mejorado: 107 / 137 = **78.1 %**, una mejora de **+23.3 puntos porcentuales**. El tiempo NVA baja de 95 a 30 minutos (**−68.4 %**).'
  },
  {
    n: 10,
    q: '¿Qué diferencia hay entre el DAP actual y el DAP mejorado?',
    a: 'El DAP actual tiene **12 actividades**, 8 de ellas NVA, 3 registros manuales y 210 minutos. El mejorado queda en **11 actividades**, 3 NVA, 0 registros manuales y **137 minutos**. Por símbolo: 6 operaciones (72 min), 1 transporte (10 min), 1 espera (15 min), 3 inspecciones (40 min) y 0 almacenamiento.'
  },
  {
    n: 11,
    q: '¿Cuál es el alcance del proyecto y qué quedó fuera?',
    a: 'El alcance cubre solicitudes, apertura y cierre de órdenes de trabajo, equipos y fichas técnicas, identificación por QR, programación del mantenimiento preventivo, control de repuestos, notificaciones internas y reportes de indicadores. Quedaron fuera de la etapa inicial: integración con historias clínicas, compras y contrataciones, facturación y autenticación de doble factor.'
  },
  {
    n: 12,
    q: '¿Cómo se protege la información en PCOMAN 2.0?',
    a: 'La plataforma usa autenticación con **JWT**, contraseñas con **bcrypt**, control de acceso por roles y políticas **RLS** (Row Level Security) en PostgreSQL sobre Supabase, además de auditoría y respaldos automáticos diarios. El código QR solo identifica al equipo: no contiene credenciales ni abre el sistema sin iniciar sesión.'
  },
  {
    n: 13,
    q: '¿Por qué en el diagnóstico temprano se habla de 74 % y en el Pareto de causas raíz de 85 %?',
    a: 'Son dos niveles de análisis. En la encuesta inicial, los **4 primeros problemas** de 6 concentraban el **74 %** del impacto. Luego, al llevar esos problemas a causas raíz con los cinco porqués, las **4 primeras causas** de 6 concentran el **85 %** del Pareto. Ambos resultados apuntan a la misma prioridad: modernizar PCOMAN, eliminar el registro manual, incorporar QR y automatizar los preventivos.'
  },
  {
    n: 14,
    q: '¿Cómo funcionan los preventivos y las alertas automáticas?',
    a: 'PCOMAN 2.0 programa el mantenimiento preventivo por equipo y **genera automáticamente la orden de trabajo** cuando corresponde. Además envía notificaciones por **correo electrónico (SMTP) y SMS** para advertir con anticipación las fechas de inspección preventiva y avisar sobre asignaciones o stock bajo. Esto elimina la dependencia de recordatorios manuales.'
  },
  {
    n: 15,
    q: '¿Qué metas de seguimiento se plantearon?',
    a: 'Tiempo promedio de atención **≤ 140 min**; eficiencia del proceso **≥ 75 %**; OTM cerradas a tiempo **≥ 90 %**; equipos con QR **≥ 90 %**; preventivos ejecutados **≥ 90 %**; disponibilidad de equipos **≥ 95 %**; y satisfacción del usuario **≥ 80 %**. La línea base de disponibilidad era aproximadamente 88 %.'
  },
  {
    n: 16,
    q: '¿Qué recomendaciones dejaron para sostener el sistema?',
    a: 'Designar un responsable de Sistemas/TI para ejecutar y verificar respaldos diarios, auditar permisos y mantener vigentes los servicios. Hacer obligatorio el registro y etiquetado QR antes del ingreso de cualquier equipo nuevo o donado. Programar capacitaciones semestrales e inducción continua. Revisar mensualmente MTBF/MTTR, disponibilidad y stock mínimo, y proyectar una Fase 2 con analítica predictiva de repuestos y repositorio documental.'
  }
];
