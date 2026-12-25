window.PCOMANQUIZ = [
  {
    q: '¿En qué tecnología estaba hecho PCOMAN 2.8?',
    options: ['FoxPro 2.6 de 16 bits', 'React 18 + TypeScript', 'PostgreSQL 17', 'Visual Basic .NET'],
    answer: 0,
    explain: 'PCOMAN 2.8 era un ejecutable de 16 bits creado en 1999 sobre FoxPro 2.6, con archivos locales.'
  },
  {
    q: '¿Cuál era el tiempo promedio de atención por solicitud antes de PCOMAN 2.0?',
    options: ['95 minutos', '137 minutos', '210 minutos (3.5 horas)', '120 minutos'],
    answer: 2,
    explain: 'El ciclo promedio era de 210 minutos (3.5 h) por solicitud, con 12 % de equipos fuera de servicio.'
  },
  {
    q: '¿Qué porcentaje de equipos estaba fuera de servicio con el proceso anterior?',
    options: ['5 %', '12 %', '25 %', '45 %'],
    answer: 1,
    explain: 'El 12 % de los equipos estaba fuera de servicio, según el planteamiento del problema.'
  },
  {
    q: '¿Cuántas horas mensuales se perdían en transcripción y retrabajo?',
    options: ['20 horas', '40 horas', '95 horas', '190 horas'],
    answer: 1,
    explain: 'Se perdían 40 horas mensuales en transcripción y retrabajo; además había S/ 1,200 mensuales en compras de emergencia.'
  },
  {
    q: '¿Cuánto representaban los sobrecostos mensuales por compras de emergencia de repuestos?',
    options: ['S/ 300.00', 'S/ 1,200.00', 'S/ 2,137.00', 'S/ 25,644.00'],
    answer: 1,
    explain: 'Los sobrecostos por compras de emergencia eran de S/ 1,200 mensuales.'
  },
  {
    q: '¿Qué porcentaje de órdenes presentaba observaciones o datos duplicados?',
    options: ['12 %', '25 %', '40 %', '54.8 %'],
    answer: 1,
    explain: 'El 25 % de las órdenes tenía observaciones o datos duplicados por no contar con identificación digital QR.'
  },
  {
    q: '¿Cuántos minutos improductivos (NVA) había por cada solicitud?',
    options: ['30 minutos', '45 minutos', '95 minutos', '115 minutos'],
    answer: 2,
    explain: 'Había 95 minutos de tiempos improductivos por solicitud, equivalentes a 190 horas al mes.'
  },
  {
    q: '¿Cuál era la eficiencia operativa actual del proceso?',
    options: ['45.2 %', '54.8 %', '78.1 %', '85 %'],
    answer: 1,
    explain: 'El proceso operaba con 54.8 % de eficiencia; la meta con PCOMAN 2.0 fue 78.1 %.'
  },
  {
    q: 'En el Pareto, ¿cuántas causas raíz concentraban el 85 % de los retrasos?',
    options: ['2 causas', '3 causas', '4 causas', '6 causas'],
    answer: 2,
    explain: 'Cuatro causas raíz concentraban el 85 %: PCOMAN 2.8 obsoleto (30 %), registro manual (25 %), ausencia de QR (18 %) y falta de preventivos (12 %).'
  },
  {
    q: '¿Cuál fue la causa raíz con mayor peso en el Pareto (30 %)?',
    options: ['Registro manual y duplicado', 'Ausencia de QR e historial centralizado', 'Sistema PCOMAN 2.8 obsoleto', 'Falta de preventivos automáticos'],
    answer: 2,
    explain: 'El sistema PCOMAN 2.8 obsoleto encabezaba el Pareto con 30 % de los retrasos.'
  },
  {
    q: '¿A cuánto se proyecta reducir el ciclo de atención con PCOMAN 2.0?',
    options: ['De 210 a 137 minutos (-34.8 %)', 'De 210 a 95 minutos (-54.8 %)', 'De 95 a 30 minutos (-68.4 %)', 'De 137 a 120 minutos (-12.4 %)'],
    answer: 0,
    explain: 'El ciclo baja de 210 a 137 minutos, una reducción de 34.8 %.'
  },
  {
    q: '¿A cuánto sube la eficiencia operativa proyectada con la mejora?',
    options: ['54.8 %', '68.4 %', '78.1 %', '85 %'],
    answer: 2,
    explain: 'La eficiencia se eleva de 54.8 % a 78.1 %, mientras los tiempos improductivos bajan de 95 a 30 minutos (-68.4 %).'
  },
  {
    q: '¿Cuántas fases tuvo el Plan de Mejora?',
    options: ['2 fases', '3 fases', '4 fases', '5 fases'],
    answer: 2,
    explain: 'Fueron cuatro fases: preparación/migración, desarrollo/despliegue, integración física-digital y validación/producción.'
  },
  {
    q: '¿Cuántas tablas históricas se migraron desde FoxPro 2.6?',
    options: ['10 tablas', '13 tablas', '18 tablas', '38 tablas'],
    answer: 1,
    explain: 'Se extrajeron, limpiaron y migraron 13 tablas históricas de FoxPro 2.6 hacia PostgreSQL 17.'
  },
  {
    q: '¿Cuántas tablas tiene la base de datos relacional en PostgreSQL según el proyecto?',
    options: ['13 tablas', '18 tablas', '38 tablas', '49 tablas'],
    answer: 2,
    explain: 'La base relacional normalizada quedó con 38 tablas en PostgreSQL 17 (Supabase).'
  },
  {
    q: '¿Cuántos módulos web se implementaron en PCOMAN 2.0?',
    options: ['7 módulos', '13 módulos', '18 módulos', '38 módulos'],
    answer: 2,
    explain: 'Son 18 módulos web desarrollados en React 18, TypeScript y Vite.'
  },
  {
    q: '¿Cuántos equipos biomédicos están inventariados en la demo del sistema?',
    options: ['38 equipos', '95 equipos', '154 equipos', '210 equipos'],
    answer: 2,
    explain: 'La demo muestra 154 equipos biomédicos inventariados en el Dashboard.'
  },
  {
    q: '¿Qué stack usa PCOMAN 2.0 en el cliente?',
    options: ['React 18, TypeScript y Vite', 'FoxPro 2.6 y archivos DBF', 'PHP y MySQL', 'Java y Swing'],
    answer: 0,
    explain: 'PCOMAN 2.0 usa React 18, TypeScript y Vite en el cliente, con PostgreSQL sobre Supabase en el servidor.'
  },
  {
    q: '¿En cuánto se redujeron los tiempos improductivos (de 95 a 30 minutos)?',
    options: ['34.8 %', '45.2 %', '54.8 %', '68.4 %'],
    answer: 3,
    explain: 'Los tiempos improductivos bajaron de 95 a 30 minutos, una reducción de 68.4 %.'
  },
  {
    q: '¿Cuál es el costo total de implementación del proyecto?',
    options: ['S/ 1,783.90', 'S/ 2,043.10', 'S/ 2,137.00', 'S/ 25,644.00'],
    answer: 1,
    explain: 'El costo total fue S/ 2,043.10: inversión directa S/ 1,783.90 + otros costos S/ 259.20.'
  },
  {
    q: '¿Cuánto es el ahorro operativo mensual proyectado?',
    options: ['S/ 1,200.00', 'S/ 2,043.10', 'S/ 2,137.00', 'S/ 25,644.00'],
    answer: 2,
    explain: 'El ahorro operativo mensual es S/ 2,137.00, que proyecta S/ 25,644.00 anuales.'
  },
  {
    q: '¿Cuál es el beneficio anual proyectado?',
    options: ['S/ 2,137.00', 'S/ 12,000.00', 'S/ 25,644.00', 'S/ 31,000.00'],
    answer: 2,
    explain: 'El beneficio anual proyectado es S/ 25,644.00.'
  },
  {
    q: '¿Qué indica el B/C de 12.55 sobre la inversión inicial?',
    options: ['Que el proyecto pierde S/ 12.55 por cada sol', 'Que por cada S/ 1 invertido se recuperan S/ 11.55 de ganancia neta anual', 'Que la inversión se recupera en 12.55 meses', 'Que el ahorro anual es 12.55 %'],
    answer: 1,
    explain: 'B/C = 12.55 significa S/ 11.55 de ganancia neta anual por cada S/ 1 invertido. El B/C integral es 9.93.'
  },
  {
    q: '¿Cuál es el PRI (Periodo de Recuperación de la Inversión)?',
    options: ['0.96 meses (≈ 29 días)', '1.25 meses (≈ 38 días)', '9.93 meses', '12.55 meses'],
    answer: 0,
    explain: 'El PRI es 0.96 meses, es decir, aproximadamente 29 días.'
  },
  {
    q: '¿Qué incluye el B/C integral de 9.93 que no incluye el 12.55?',
    options: ['Los costos operativos anuales de la nube (S/ 540.00)', 'Las horas de capacitación', 'El costo de las etiquetas QR', 'La depreciación de las PC'],
    answer: 0,
    explain: 'El integral incluye S/ 540.00 de gasto operativo anual en la nube (S/ 45/mes): costo total anualizado S/ 2,583.10.'
  },
  {
    q: '¿Qué significan las siglas MTBF y MTTR?',
    options: ['Mantenimiento Técnico Básico / Tiempo Total de Reparación', 'Tiempo Medio Entre Fallas / Tiempo Medio de Reparación', 'Método de Trabajo por Fallas / Tiempo de Trabajo Real', 'Máximo Tiempo Bien / Mínimo Tiempo de Revisión'],
    answer: 1,
    explain: 'MTBF = Tiempo Medio Entre Fallas (confiabilidad); MTTR = Tiempo Medio de Reparación (rapidez de respuesta).'
  },
  {
    q: 'Si el QR está pegado en el equipo, ¿cualquier persona externa puede entrar al sistema?',
    options: ['Sí, el QR contiene la contraseña', 'No, porque el sistema exige autenticación con roles y aplica RLS en Supabase', 'Solo si está conectado a la red del hospital', 'Sí, pero solo puede ver el historial'],
    answer: 1,
    explain: 'El QR solo lleva a la plataforma; el acceso exige credenciales válidas y está protegido con roles y seguridad a nivel de fila (RLS).'
  },
  {
    q: '¿Qué se hace si se cae internet o la luz en el hospital?',
    options: ['El sistema se apaga y no hay registro', 'Se activa un plan de contingencia manual con formatos físicos que luego se regularizan', 'Se pierden las órdenes abiertas', 'Se continúa solo con FoxPro 2.8'],
    answer: 1,
    explain: 'Existe un protocolo manual de respaldo con formatos físicos que después se regularizan en el sistema; además se puede operar desde celulares con datos móviles.'
  },
  {
    q: '¿Cuántas horas-hombre al mes se liberan con el ahorro de 73 minutos en 120 solicitudes?',
    options: ['73 horas', '95 horas', '146 horas-hombre', '190 horas-hombre'],
    answer: 2,
    explain: '120 solicitudes × 73 minutos = 146 horas-hombre al mes, equivalentes a S/ 1,752.00 a S/ 12/h.'
  },
  {
    q: '¿Cómo queda el DAP mejorado frente al DAP actual?',
    options: ['12 actividades y 8 NVA; 210 minutos', '11 actividades y 3 NVA; 137 minutos', '10 actividades y 2 NVA; 95 minutos', '11 actividades y 5 NVA; 140 minutos'],
    answer: 1,
    explain: 'El DAP mejorado pasa de 12 a 11 actividades y de 8 a 3 actividades NVA, elimina los 3 registros manuales y reduce el tiempo total de 210 a 137 minutos.'
  },
  {
    q: '¿Cómo se compone la inversión total de S/ 2,043.10?',
    options: ['S/ 1,200.00 de equipos + S/ 843.10 de software', 'S/ 1,783.90 directos + S/ 259.20 otros e indirectos', 'S/ 2,043.10 íntegros en etiquetas QR', 'S/ 1,500.00 directos + S/ 543.10 de capacitación'],
    answer: 1,
    explain: 'La inversión directa es S/ 1,783.90 (etiquetado QR, horas técnicas y depreciación) y los otros costos e indirectos suman S/ 259.20 (notificaciones y certificado SSL).'
  },
  {
    q: '¿Cómo se llega al ahorro mensual de S/ 2,137.00?',
    options: ['S/ 1,752 por 146 h de trabajo + S/ 85 de papelería + S/ 300 de compras de emergencia', 'S/ 2,043.10 de inversión + S/ 93.90 de papelería', 'S/ 1,200 de compras de emergencia + S/ 937 de horas técnicas', 'S/ 2,137 por 120 solicitudes × S/ 17.81'],
    answer: 0,
    explain: '146 h × S/ 12/h = S/ 1,752.00, más S/ 85.00 de papelería y S/ 300.00 de reducción de compras de emergencia: S/ 2,137.00 mensuales.'
  },
  {
    q: '¿Qué diferencia hay entre el 74 % del diagnóstico temprano y el 85 % del Pareto?',
    options: ['Son la misma cifra redondeada de dos formas distintas', '74 % = 4 problemas de la encuesta inicial; 85 % = 4 causas raíz del Pareto', '74 % = causas raíz; 85 % = problemas de la encuesta inicial', '74 % = ahorro mensual; 85 % = eficiencia proyectada'],
    answer: 1,
    explain: 'Son dos niveles de análisis: en la encuesta inicial los 4 primeros problemas de 6 concentraban el 74 %; al llevar los problemas a causas raíz con los cinco porqués, las 4 primeras causas de 6 concentran el 85 % del Pareto.'
  },
  {
    q: '¿Qué metas de seguimiento se fijaron para disponibilidad de equipos y satisfacción del usuario?',
    options: ['Disponibilidad ≥ 80 % y satisfacción ≥ 70 %', 'Disponibilidad ≥ 90 % y satisfacción ≥ 75 %', 'Disponibilidad ≥ 95 % y satisfacción ≥ 80 %', 'Disponibilidad ≥ 99 % y satisfacción ≥ 90 %'],
    answer: 2,
    explain: 'Las metas incluyen disponibilidad de equipos ≥ 95 % y satisfacción del usuario ≥ 80 %, además de tiempo ≤ 140 min, eficiencia ≥ 75 %, OTM a tiempo ≥ 90 %, equipos con QR ≥ 90 % y preventivos ≥ 90 %.'
  },
  {
    q: '¿Cuál de estos frentes quedó fuera del alcance inicial de PCOMAN 2.0?',
    options: ['Programación del mantenimiento preventivo', 'Identificación de equipos por QR', 'Integración con historias clínicas, compras, facturación y 2FA', 'Control de repuestos y reportes de indicadores'],
    answer: 2,
    explain: 'El alcance inicial cubre solicitudes, órdenes de trabajo, equipos, QR, preventivos, repuestos, notificaciones y reportes. Quedaron fuera integración con historias clínicas, compras y contrataciones, facturación y autenticación de doble factor.'
  },
  {
    q: '¿Qué equipo y qué código se usan para mostrar la hoja de vida en la demo?',
    options: ['Autoclave a Vapor · BIO-00060', 'Bomba de infusión · BIO-00001', 'Monitor multiparámetro · BIO-00154', 'Equipo de rayos X · BIO-00013'],
    answer: 0,
    explain: 'La demo usa 154 equipos y abre la hoja de vida del Autoclave a Vapor con código BIO-00060; el código de ejemplo del formato es H.S.T-EQ. BIO-00001.'
  },
  {
    q: '¿Por qué se eligieron códigos QR y no sensores conectados directamente a los equipos?',
    options: ['Porque los sensores son más caros que todo el proyecto', 'Porque los equipos tienen electrónica cerrada de fábrica y el QR es no invasivo', 'Porque el hospital prohíbe cualquier dispositivo electrónico', 'Porque el QR transmite la contraseña del sistema'],
    answer: 1,
    explain: 'Los equipos biomédicos tienen electrónica cerrada de fábrica; intervenirlos compromete garantías y seguridad clínica. El QR es no invasivo, de bajo costo y preserva la garantía; solo identifica al equipo.'
  }
];
