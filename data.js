window.PCOMANDATA = {
  "meta": {
    "title": "Sustentación PCOMAN 2.0",
    "subtitle": "Proyecto de Mejora — Hospital Santa Teresa de Abancay",
    "authors": [
      "Piero Lampard Ñaupas Altamirano",
      "Roits Samir Altamirano Martinez"
    ],
    "career": "Ingeniería de Software con Inteligencia Artificial (SENATI)",
    "eventDate": "2026-12-28",
    "totalMinutes": 20,
    "blockA": {
      "label": "Bloque 1 — Expositor A",
      "slides": [
        1,
        7
      ],
      "minutes": 9
    },
    "blockB": {
      "label": "Bloque 2 — Expositor B",
      "slides": [
        8,
        15
      ],
      "minutes": 11
    }
  },
  "slides": [
    {
      "num": 1,
      "num2": null,
      "title": "Carátula y saludo de entrada",
      "duration": "45 seg",
      "speaker": "A",
      "blocks": [
        {
          "type": "p",
          "text": "\"Buenos días con todos los miembros del jurado calificador, instructores y compañeros presentes. Somos **Piero Lampard Ñaupas Altamirano** y **Roits Samir Altamirano Martinez** *(o viceversa, según quién inicie)*, estudiantes de la carrera de **Ingeniería de Software con Inteligencia Artificial**, y venimos a presentarles nuestro Proyecto de Mejora titulado: **‘Implementación de un sistema multiplataforma de gestión PCOMAN 2.0 con panel de control en equipos biomédicos en el mantenimiento preventivo y correctivo en el Hospital Santa Teresa de Abancay’**."
        },
        {
          "type": "p",
          "text": "Para iniciar con la exposición, comenzaré detallando los datos de la empresa y el diagnóstico del problema encontrado, para luego dar pase a mi compañero con la implementación del sistema, la demostración en vivo y la evaluación económica.\""
        }
      ],
      "keywords": [
        "Piero Lampard Ñaupas Altamirano",
        "Roits Samir Altamirano Martinez",
        "Ingeniería de Software con Inteligencia Artificial",
        "‘Implementación de un sistema multiplataforma de gestión PCOMAN 2.0 con panel de control en equipos biomédicos en el mantenimiento preventivo y correctivo en el Hospital Santa Teresa de Abancay’"
      ],
      "demo": []
    },
    {
      "num": 2,
      "num2": null,
      "title": "Datos de la empresa",
      "duration": "1 min",
      "speaker": "A",
      "blocks": [
        {
          "type": "p",
          "text": "\"Bien, nuestro proyecto se ejecutó en la **Asociación Civil Santa Teresa – Abancay**, conocida comercialmente como **Hospital Santa Teresa**, con RUC **20490736400**, ubicada en la **Av. Enrique Pélach N.° 222, aquí en Abancay**."
        },
        {
          "type": "p",
          "text": "Como institución de salud sin fines de lucro, brinda atención integral en consulta externa, especialidades médicas, laboratorio clínico, diagnóstico por imágenes, farmacia y campañas asistenciales. Para que todos estos servicios atiendan sin interrupciones, dependen directamente de la operatividad de su equipamiento biomédico.\""
        }
      ],
      "keywords": [
        "Asociación Civil Santa Teresa – Abancay",
        "Hospital Santa Teresa",
        "20490736400",
        "Av. Enrique Pélach N.° 222, aquí en Abancay"
      ],
      "demo": []
    },
    {
      "num": 3,
      "num2": null,
      "title": "Planteamiento del problema",
      "duration": "1 min 30 seg",
      "speaker": "A",
      "blocks": [
        {
          "type": "p",
          "text": "\"Al realizar nuestras prácticas en el área de Informática y Mantenimiento, identificamos un cuello de botella crítico: la gestión dependía originalmente de **PCOMAN 2.8**, un software de escritorio antiguo creado en **1999** sobre **FoxPro 2.6 de 16 bits**."
        },
        {
          "type": "p",
          "text": "Al quedar obsoleto y aislado frente a los equipos actuales, el personal tuvo que trabajar con registros manuales dispersos en cuadernos, hojas de cálculo y fichas físicas. Como ven en el cuadro, esto generaba seis problemas concretos:"
        },
        {
          "type": "bullet",
          "text": "Un ciclo promedio de atención de **3.5 horas (210 minutos)** por solicitud, con un **12 %** de equipos fuera de servicio."
        },
        {
          "type": "bullet",
          "text": "**40 horas mensuales** perdidas solo en transcripción y retrabajo, además de **S/ 1,200 mensuales** en sobrecostos por compras de emergencia de repuestos."
        },
        {
          "type": "bullet",
          "text": "**25 %** de órdenes con observaciones o datos duplicados por carecer de identificación digital mediante código QR."
        },
        {
          "type": "bullet",
          "text": "**95 minutos** de tiempos improductivos (NVA) por cada solicitud —equivalentes a **190 horas al mes**— dedicados a buscar historiales en papel y trasladarse."
        },
        {
          "type": "bullet",
          "text": "Falta de un canal formal de solicitudes para las áreas médicas y **cero reportes automáticos** de indicadores como MTBF y MTTR."
        },
        {
          "type": "p",
          "text": "En resumen: el proceso actual operaba con apenas **54.8 % de eficiencia**.\""
        }
      ],
      "keywords": [
        "PCOMAN 2.8",
        "1999",
        "FoxPro 2.6 de 16 bits",
        "3.5 horas (210 minutos)",
        "12 %",
        "40 horas mensuales",
        "S/ 1,200 mensuales",
        "25 %",
        "95 minutos",
        "190 horas al mes",
        "cero reportes automáticos",
        "54.8 % de eficiencia"
      ],
      "demo": []
    },
    {
      "num": 4,
      "num2": null,
      "title": "Objetivos",
      "duration": "1 min",
      "speaker": "A",
      "blocks": [
        {
          "type": "p",
          "text": "\"Frente a esta problemática, nos planteamos como **Objetivo General** implementar un sistema web multiplataforma de gestión denominado **PCOMAN 2.0** para optimizar el mantenimiento preventivo y correctivo de los equipos biomédicos del Hospital Santa Teresa de Abancay, integrando códigos QR, historial técnico centralizado y alertas automáticas por correo electrónico y SMS."
        },
        {
          "type": "p",
          "text": "Para alcanzarlo, definimos dos **Objetivos Específicos**:"
        },
        {
          "type": "bullet",
          "text": "**Primero:** Estructurar una base de datos relacional para digitalizar el inventario y las fichas técnicas, incorporando códigos QR únicos que permitan consultar el historial y registrar intervenciones desde cualquier dispositivo."
        },
        {
          "type": "bullet",
          "text": "**Segundo:** Desarrollar un panel de control web para supervisar órdenes de trabajo, stock de repuestos y cálculo automático de indicadores, integrando notificaciones por correo y SMS para evitar retrasos.\""
        }
      ],
      "keywords": [
        "Objetivo General",
        "PCOMAN 2.0",
        "Objetivos Específicos",
        "Primero:",
        "Segundo:"
      ],
      "demo": []
    },
    {
      "num": 5,
      "num2": null,
      "title": "Marco teórico — PCOMAN 2.8 vs. PCOMAN 2.0",
      "duration": "1 min 15 seg",
      "speaker": "A",
      "blocks": [
        {
          "type": "p",
          "text": "\"En esta comparativa vemos el salto tecnológico que logramos con la propuesta:"
        },
        {
          "type": "bullet",
          "text": "**PCOMAN 2.8** era un ejecutable de 16 bits en FoxPro 2.6 con archivos locales, sin acceso web, sin códigos QR, con clave local simple y sin cálculo de indicadores."
        },
        {
          "type": "bullet",
          "text": "**PCOMAN 2.0**, desarrollado desde cero por nosotros en 2026, opera bajo una arquitectura web multiplataforma en la nube con **React 18, TypeScript y Vite** en el cliente, y **PostgreSQL sobre Supabase** en el servidor. Permite ingresar desde cualquier navegador o celular autorizado, escanear etiquetas QR en campo, calcular automáticamente **MTBF y MTTR**, y proteger la información mediante inicio de sesión con roles y auditoría.\""
        }
      ],
      "keywords": [
        "PCOMAN 2.8",
        "PCOMAN 2.0",
        "React 18, TypeScript y Vite",
        "PostgreSQL sobre Supabase",
        "MTBF y MTTR"
      ],
      "demo": []
    },
    {
      "num": 6,
      "num2": null,
      "title": "Fundamentos teóricos",
      "duration": "45 seg",
      "speaker": "A",
      "blocks": [
        {
          "type": "p",
          "text": "\"Conceptualmente, nuestro proyecto se sustenta en cinco pilares:"
        },
        {
          "type": "bullet",
          "text": "El **Equipo Biomédico**, como dispositivo clínico esencial para diagnóstico y tratamiento."
        },
        {
          "type": "bullet",
          "text": "El **Código QR**, como vínculo físico-digital no invasivo, ya que los equipos médicos tienen electrónica cerrada de fábrica."
        },
        {
          "type": "bullet",
          "text": "El **Panel de Control**, para monitorear órdenes, equipos críticos y alertas en tiempo real."
        },
        {
          "type": "bullet",
          "text": "Y los indicadores internacionales de mantenimiento: **MTBF** (Tiempo Medio Entre Fallas, que mide la confiabilidad del equipo) y **MTTR** (Tiempo Medio de Reparación, que mide la rapidez de respuesta técnica).\""
        }
      ],
      "keywords": [
        "Equipo Biomédico",
        "Código QR",
        "Panel de Control",
        "MTBF",
        "MTTR"
      ],
      "demo": []
    },
    {
      "num": 7,
      "num2": null,
      "title": "Análisis del problema planteado — DAP y Pareto",
      "duration": "1 min 30 seg",
      "speaker": "A",
      "blocks": [
        {
          "type": "p",
          "text": "\"Para cuantificar el problema con herramientas de ingeniería, levantamos el **Diagrama de Análisis del Proceso (DAP)** actual y un **Diagrama de Pareto 80-20**:"
        },
        {
          "type": "bullet",
          "text": "En el DAP actual (tabla izquierda), de las **12 actividades** que toma atender una solicitud (**210 minutos**), **95 minutos (45.2 %)** son tiempos improductivos de transporte, espera, doble registro y archivo manual, dejando una eficiencia de **54.8 %**."
        },
        {
          "type": "bullet",
          "text": "En el **Pareto** (tabla derecha), comprobamos que el **85 % de los retrasos** proviene de solo **4 causas raíz**: el sistema PCOMAN 2.8 obsoleto (30 %), el registro manual y duplicado (25 %), la ausencia de QR e historial centralizado (18 %) y la falta de preventivos automáticos (12 %)."
        },
        {
          "type": "p",
          "text": "Al atacar estas cuatro causas con PCOMAN 2.0, proyectamos reducir el ciclo de **210 a 137 minutos (-34.8 %)** y elevar la eficiencia a **78.1 %**. Ahora le doy pase a mi compañero para que explique el plan de mejora, muestre el sistema en funcionamiento y presente la evaluación económica.\""
        }
      ],
      "keywords": [
        "Diagrama de Análisis del Proceso (DAP)",
        "Diagrama de Pareto 80-20",
        "12 actividades",
        "210 minutos",
        "95 minutos (45.2 %)",
        "54.8 %",
        "Pareto",
        "85 % de los retrasos",
        "4 causas raíz",
        "210 a 137 minutos (-34.8 %)",
        "78.1 %"
      ],
      "demo": []
    },
    {
      "num": 8,
      "num2": null,
      "title": "Plan de mejora",
      "duration": "1 min 15 seg",
      "speaker": "B",
      "blocks": [
        {
          "type": "p",
          "text": "\"Muchas gracias. Continuando con la presentación, ejecutamos el Plan de Mejora en **cuatro fases**:"
        },
        {
          "type": "bullet",
          "text": "**Fase 1 (Preparación y migración):** Extrajimos, limpiamos y ordenamos las **13 tablas históricas** de FoxPro 2.6 mediante Python, migrando todo hacia una base de datos relacional normalizada de **38 tablas en PostgreSQL 17 (Supabase)**."
        },
        {
          "type": "bullet",
          "text": "**Fase 2 (Desarrollo y despliegue):** Implementamos los **18 módulos web** en React 18, TypeScript y Vite, con control de acceso por roles y alertas automáticas por correo y SMS."
        },
        {
          "type": "bullet",
          "text": "**Fase 3 (Integración física-digital):** Realizamos el inventario en campo, el etiquetado QR adhesivo en los equipos y el registro de stock de repuestos."
        },
        {
          "type": "bullet",
          "text": "**Fase 4 (Validación y producción):** Ejecutamos la marcha blanca, pruebas de escaneo QR, alertas y capacitación al personal."
        },
        {
          "type": "p",
          "text": "Con esto, logramos bajar los tiempos improductivos de **95 a 30 minutos (-68.4 %)** y subir la eficiencia operativa de **54.8 % a 78.1 %**.\""
        }
      ],
      "keywords": [
        "cuatro fases",
        "Fase 1 (Preparación y migración):",
        "13 tablas históricas",
        "38 tablas en PostgreSQL 17 (Supabase)",
        "Fase 2 (Desarrollo y despliegue):",
        "18 módulos web",
        "Fase 3 (Integración física-digital):",
        "Fase 4 (Validación y producción):",
        "95 a 30 minutos (-68.4 %)",
        "54.8 % a 78.1 %"
      ],
      "demo": []
    },
    {
      "num": 9,
      "num2": null,
      "title": "Evidencia del sistema PCOMAN 2.0 + DEMO EN VIVO",
      "duration": "3 min",
      "speaker": "B",
      "blocks": [
        {
          "type": "p",
          "text": "\"En la Diapositiva 9 mostramos tres vistas clave de **PCOMAN 2.0** ya en operación, y vamos a mostrarles directamente el sistema real en pantalla:"
        },
        {
          "type": "bullet",
          "text": "**Dashboard:** Centraliza el resumen general del mantenimiento en tiempo real: órdenes abiertas, los **154 equipos biomédicos** inventariados, equipos críticos, costo acumulado de mantenimiento, solicitudes pendientes y alertas de stock bajo o garantías por vencer."
        },
        {
          "type": "bullet",
          "text": "**Inventario de equipos y QR:** Aquí cada equipo cuenta con su código patrimonial único —como `H.S.T- EQ. BIO-00001`—, su ubicación por servicio, estado operativo y acceso directo para imprimir su etiqueta QR o escanearla desde el celular."
        },
        {
          "type": "bullet",
          "text": "**Hoja de vida:** Al ingresar a un equipo específico, por ejemplo el *Autoclave a Vapor* (`BIO-00060`), visualizamos su historial completo, línea de tiempo, calibraciones, traslados y el botón *Solicitar* para generar órdenes de trabajo al instante.\""
        }
      ],
      "keywords": [
        "PCOMAN 2.0",
        "Dashboard:",
        "154 equipos biomédicos",
        "Inventario de equipos y QR:",
        "Hoja de vida:"
      ],
      "demo": [
        "Abrir previamente la pestaña con la sesión iniciada.",
        "Mostrar Dashboard (154 equipos registrados y tarjetas de estado).",
        "Entrar a Equipos (mostrar buscador y códigos `H.S.T- EQ. BIO-...`).",
        "Abrir Hoja de vida de un equipo + botón Imprimir etiqueta QR.",
        "Regresar rápidamente a la presentación."
      ]
    },
    {
      "num": 10,
      "num2": null,
      "title": "Consideraciones",
      "duration": "1 min",
      "speaker": "B",
      "blocks": [
        {
          "type": "p",
          "text": "\"Para asegurar que el sistema sea sostenible y seguro dentro del hospital, establecimos nueve consideraciones clave:"
        },
        {
          "type": "bullet",
          "text": "En lo **técnico**: respaldo automático en Supabase, control estricto por roles, trazabilidad QR, seguimiento continuo de indicadores y aprovechamiento de las PCs existentes sin invertir en servidores físicos nuevos."
        },
        {
          "type": "bullet",
          "text": "En lo **operativo**: un plan de contingencia manual ante cortes de red o energía, además de protocolos de bioseguridad clínica y uso de EPP al intervenir equipos en sala."
        },
        {
          "type": "bullet",
          "text": "En lo **ambiental**: política de cero papel al eliminar las fichas físicas y formatos impresos.\""
        }
      ],
      "keywords": [
        "técnico",
        "operativo",
        "ambiental"
      ],
      "demo": []
    },
    {
      "num": 11,
      "num2": null,
      "title": "Costos del proyecto",
      "duration": "1 min",
      "speaker": "B",
      "blocks": [
        {
          "type": "p",
          "text": "\"Respecto a la inversión del proyecto, el costo total de implementación fue de **S/ 2,043.10**, dividido en:"
        },
        {
          "type": "bullet",
          "text": "**Inversión directa de S/ 1,783.90:** Que abarca insumos físicos de etiquetado QR, valorización de horas técnicas y depreciación de equipos."
        },
        {
          "type": "bullet",
          "text": "**Otros costos e indirectos de S/ 259.20:** Destinados a servicios de notificación por correo/SMS y certificado SSL."
        },
        {
          "type": "p",
          "text": "Como ven, es una inversión sumamente baja para un hospital porque toda la arquitectura base utiliza tecnologías *open source* sobre la infraestructura de red e internet que la institución ya tiene.\""
        }
      ],
      "keywords": [
        "S/ 2,043.10",
        "Inversión directa de S/ 1,783.90:",
        "Otros costos e indirectos de S/ 259.20:"
      ],
      "demo": []
    },
    {
      "num": 12,
      "num2": null,
      "title": "Relación Técnico-Económica",
      "duration": "1 min 15 seg",
      "speaker": "B",
      "blocks": [
        {
          "type": "p",
          "text": "\"Al evaluar la rentabilidad del proyecto en la Diapositiva 12, observamos lo siguiente:"
        },
        {
          "type": "bullet",
          "text": "Gracias a la reducción de tiempos muertos, eliminación de papelería y control de compras de emergencia, el sistema genera un **ahorro operativo mensual de S/ 2,137.00**, lo que proyecta un **beneficio anual de S/ 25,644.00**."
        },
        {
          "type": "bullet",
          "text": "Al dividir este beneficio anual entre la inversión inicial de S/ 2,043.10, obtenemos un indicador **Beneficio/Costo (B/C) de 12.55** —y de **9.93** en el escenario integral considerando costos operativos anuales—."
        },
        {
          "type": "bullet",
          "text": "Esto significa que **por cada S/ 1.00 invertido, el hospital recupera S/ 11.55 de ganancia neta anual**, logrando recuperar el 100 % de su inversión en un **PRI de 0.96 meses**, es decir, en aproximadamente **29 días**.\""
        }
      ],
      "keywords": [
        "ahorro operativo mensual de S/ 2,137.00",
        "beneficio anual de S/ 25,644.00",
        "Beneficio/Costo (B/C) de 12.55",
        "9.93",
        "por cada S/ 1.00 invertido, el hospital recupera S/ 11.55 de ganancia neta anual",
        "PRI de 0.96 meses",
        "29 días"
      ],
      "demo": []
    },
    {
      "num": 13,
      "num2": null,
      "title": "Conclusiones",
      "duration": "1 min",
      "speaker": "B",
      "blocks": [
        {
          "type": "p",
          "text": "\"En conclusión, cumplimos con cada uno de los objetivos propuestos:"
        },
        {
          "type": "bullet",
          "text": "**Objetivo general:** Implementamos PCOMAN 2.0, reduciendo el tiempo de atención de **210 a 137 minutos (-34.8 %)**, disminuyendo los tiempos improductivos en **68.4 %** y elevando la eficiencia operativa de **54.8 % a 78.1 %**."
        },
        {
          "type": "bullet",
          "text": "**Objetivo específico 1:** Migramos los registros antiguos de FoxPro 2.6 a PostgreSQL 17 (**38 tablas en Supabase**), integrando fichas técnicas móviles por código QR y control de acceso por roles."
        },
        {
          "type": "bullet",
          "text": "**Objetivo específico 2:** Desarrollamos el panel web de **18 módulos** para gestionar órdenes preventivas y correctivas, stock de repuestos, indicadores de fallas y alertas por correo y SMS."
        },
        {
          "type": "bullet",
          "text": "**Viabilidad económica:** El proyecto es altamente rentable, con una inversión de **S/ 2,043.10**, un ahorro de **S/ 25,644.00 al año**, un B/C de **12.55** y recuperación en menos de un mes.\""
        }
      ],
      "keywords": [
        "Objetivo general:",
        "210 a 137 minutos (-34.8 %)",
        "68.4 %",
        "54.8 % a 78.1 %",
        "Objetivo específico 1:",
        "38 tablas en Supabase",
        "Objetivo específico 2:",
        "18 módulos",
        "Viabilidad económica:",
        "S/ 2,043.10",
        "S/ 25,644.00 al año",
        "12.55"
      ],
      "demo": []
    },
    {
      "num": 14,
      "num2": 15,
      "title": "Recomendaciones y cierre",
      "duration": "1 min",
      "speaker": "B",
      "blocks": [
        {
          "type": "p",
          "text": "\"Finalmente, dejamos cuatro recomendaciones para la sostenibilidad del sistema:"
        },
        {
          "type": "bullet",
          "text": "Asignar un responsable en Sistemas/TI para verificar los respaldos diarios en Supabase, administrar permisos y mantener activos los servicios de correo y SMS."
        },
        {
          "type": "bullet",
          "text": "Establecer el etiquetado QR obligatorio antes de ingresar cualquier equipo biomédico nuevo o donado al hospital."
        },
        {
          "type": "bullet",
          "text": "Programar capacitaciones semestrales e inducción continua para técnicos, supervisores y personal asistencial."
        },
        {
          "type": "bullet",
          "text": "Revisar mensualmente los indicadores de fallas y el stock mínimo de repuestos críticos, proyectando una segunda etapa con alertas predictivas de reposición."
        },
        {
          "type": "p",
          "text": "Señores miembros del jurado, muchas gracias por su atención. Quedamos atentos a sus preguntas.\""
        }
      ],
      "keywords": [],
      "demo": []
    }
  ],
  "qa": [
    {
      "n": 1,
      "q": "¿Qué significa PCOMAN y por qué no siguieron usando el anterior?",
      "a": "Significa *Sistema de Planeamiento y Control de Mantenimiento*. La versión 2.8 fue creada en 1999 por EsSalud en FoxPro 2.6 (16 bits) con archivos locales `.DBF`. Ya no era compatible con sistemas modernos, no permitía acceso web ni móvil y carecía de indicadores automáticos, por lo que lo reconstruimos desde cero como PCOMAN 2.0."
    },
    {
      "n": 2,
      "q": "¿Por qué usaron códigos QR y no sensores conectados directo a los equipos?",
      "a": "Porque los equipos biomédicos tienen electrónica y firmware cerrados de fábrica; intervenirlos internamente anula garantías y compromete la seguridad clínica. El código QR en polipropileno es **100 % no invasivo** y permite abrir la hoja de vida desde cualquier celular autorizado en segundos."
    },
    {
      "n": 3,
      "q": "Si el QR está pegado en el equipo, ¿cualquier persona externa puede entrar?",
      "a": "No. Escanear el QR lleva a la plataforma web protegida por autenticación con roles y seguridad a nivel de fila (RLS) en Supabase; sin credenciales válidas, el sistema bloquea cualquier acceso."
    },
    {
      "n": 4,
      "q": "¿Qué pasa si se cae el internet o la luz en el hospital?",
      "a": "Se activa el **plan de contingencia manual** mediante formatos físicos de respaldo que luego se regularizan en el sistema. Además, al ser multiplataforma en la nube, los técnicos pueden seguir operando desde sus celulares con datos móviles."
    },
    {
      "n": 5,
      "q": "¿Cómo calcularon el ahorro de S/ 2,137.00 mensuales y el PRI de 29 días?",
      "a": "Con 120 solicitudes mensuales y un ahorro de 73 minutos por solicitud, se liberan **146 horas-hombre al mes** (S/ 1,752.00 a S/ 12/h), más **S/ 85.00** en ahorro de papelería y **S/ 300.00** en reducción de compras de emergencia, sumando **S/ 2,137.00/mes**. Al dividir la inversión total (**S/ 2,043.10**) entre ese ahorro mensual, da **0.96 meses ($\\approx 29$ días)**."
    },
    {
      "n": 6,
      "q": "¿Qué diferencia hay entre el B/C de 12.55 y el B/C integral de 9.93?",
      "a": "El **12.55** compara el beneficio anual (**S/ 25,644.00**) contra la inversión inicial (**S/ 2,043.10**). El **9.93 (integral)** incluye además los **S/ 540.00** de gasto operativo anual en la nube (S/ 45/mes), resultando en un costo total anualizado de **S/ 2,583.10**. En ambos casos supera ampliamente el umbral de 1."
    },
    {
      "n": 7,
      "q": "¿Por qué hay guiones (`—`) en la tabla \"Beneficio esperado\" de la Diapositiva 12?",
      "a": "Porque cada fila expresa el mismo ahorro en su escala de tiempo correspondiente: la primera muestra el ahorro operativo mensual (**S/ 2,137.00**) usado para calcular el PRI, y la segunda muestra su proyección acumulada anual (**S/ 25,644.00**) usada para calcular el indicador B/C."
    }
  ]
};
