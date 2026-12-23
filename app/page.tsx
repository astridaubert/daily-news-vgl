import Image from "next/image";

// DATOS EDITABLES — CORTE 23 DICIEMBRE 2026
const brief = {
  "fecha": "miércoles 23 de diciembre de 2026",
  "titulo": "Vector Global Logistics | Radar Logístico Global",
  "subtitulo": "Prioridades: recuperación gradual de aduanas mexicanas y Manzanillo; San Antonio (Chile) levanta la huelga con itinerarios por confirmar; presión sobre espacio marítimo desde Asia. Vigilamos congestión en Europa y las restricciones navideñas en México.",
  "noticias": [
    {
      "region": "MÉXICO · ADUANAS",
      "modo": "ALTA · DEMORAS EN DESPACHO",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Tractor-semitrailer-semitrailer.jpg",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "titular": "Fallas aduaneras presionan el cierre de año",
      "dato": "CAAAREM reportó problemas de conexión a los sistemas de validación el 22 de diciembre. T21 documentó esperas de seis a siete horas en Tijuana el día 21; COPOMA informó la reanudación gradual en Manzanillo el día 22, tras restablecerse los sistemas locales.",
      "impacto": "Riesgo de demoras fronterizas, citas perdidas y sobrecostos por inmovilización de unidades. El restablecimiento del sistema no implica que se haya liberado el rezago.",
      "accion": "Confirmar validación de pedimentos, citas y secuencia de ingreso con aduana y terminal antes de movilizar unidades.",
      "fotoCredito": "Archivo Campeche, 2005 · M.J. Lewandowski · CC BY-SA 3.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Tractor-semitrailer-semitrailer.jpg",
      "sourceUrl": "https://t21.com.mx/fallas-en-sistemas-aduaneros-en-mexico-presionan-cadenas-de-suministro-en-cierre-de-2026/"
    },
    {
      "region": "CHILE · SAN ANTONIO",
      "modo": "ALTA · RECUPERACIÓN OPERATIVA",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/0/08/Descarga_contenedores_san_antonio_terminal_internacional.jpg",
      "bandera": "https://flagcdn.com/w40/cl.png",
      "titular": "San Antonio: termina huelga en STI",
      "dato": "El 22 de diciembre, el sindicato y San Antonio Terminal Internacional alcanzaron un acuerdo. STI anunció la reanudación normal de sus operaciones desde el tercer turno de esa jornada. Maersk desvió el Polar Colombia a Valparaíso durante la paralización.",
      "impacto": "Pueden persistir ajustes en itinerarios, despachos y conexiones de exportación, especialmente de perecederos hacia Asia.",
      "accion": "Confirmar recaladas, citas de camiones y embarques reefer con la terminal y la naviera.",
      "fotoCredito": "Archivo STI, 2012 · Cristiangonzalo.m · CC BY-SA 3.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Descarga_contenedores_san_antonio_terminal_internacional.jpg",
      "sourceUrl": "https://portalportuario.cl/sindicato-firma-acuerdo-y-levanta-huelga-en-san-antonio-terminal-internacional/"
    },
    {
      "region": "ASIA · TRANSPACÍFICO",
      "modo": "ALTA · CAPACIDAD Y TARIFAS",
      "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Yangshan_Intermodal_Container_Port.JPG/1280px-Yangshan_Intermodal_Container_Port.JPG",
      "bandera": "https://flagcdn.com/w40/cn.png",
      "titular": "Asia: espacio ajustado antes de enero",
      "dato": "CV International reportó el 22 de diciembre aumento de las tarifas spot transpacíficas desde el día 15, con nuevas alzas previstas para el 1 y 15 de enero. También señaló congestión creciente en Shanghai y presión de capacidad hasta el Año Nuevo Lunar (6 de febrero).",
      "impacto": "Riesgo de modificaciones de itinerario, salidas omitidas y costos mayores para importaciones desde Asia.",
      "accion": "Confirmar espacio y tarifas con anticipación; revisar rutas y fechas de corte antes de comprometer entregas.",
      "fotoCredito": "Archivo Yangshan, 2013 · Acstar · CC0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Yangshan_Intermodal_Container_Port.JPG",
      "sourceUrl": "https://cvinternational.com/global-logistics-update-december-22-2026/"
    }
  ],
  "vigilancia": [
    {
      "titulo": "Europa | Amberes y Bremerhaven",
      "bandera": "https://flagcdn.com/w40/eu.png",
      "texto": "IAM publicó el 22 de diciembre un informe de SEACO que sitúa la utilización de patios por encima de 90% en Amberes y Bremerhaven, y cerca de 75% en London Gateway y Southampton. Coordinar citas y días libres con terminales; prever alternativas si cambia la escala del buque.",
      "sourceUrl": "https://iamovers.org/news/seaco-report-tight-trucking-capacity-and-port-congestion-expected-over-the-holidays/"
    },
    {
      "titulo": "Europa | Alemania · depósitos de contenedores",
      "bandera": "https://flagcdn.com/w40/de.png",
      "texto": "Kuehne+Nagel informó el 22 dic. una falla de sistemas de DB Intermodal Services iniciada el día 21 que afecta el manejo, retiro y devolución de contenedores vacíos en Alemania. Confirmar recuperación y procedimientos alternativos.",
      "sourceUrl": "https://mykn.kuehne-nagel.com/news/article/it-disruptions-affect-container-depots-and"
    },
    {
      "titulo": "Medio Oriente | Costos de transporte",
      "bandera": "",
      "texto": "Maersk informó el 23 dic. medidas de recuperación de costos para determinadas reservas con destino al Golfo y volatilidad en combustible aéreo, con un recargo mínimo de 15% sobre la tarifa de transporte aéreo según su aviso. Verificar alcance y vigencia.",
      "sourceUrl": "https://www.maersk.com/news/articles/2026/12/23/middle-east-operational-update-57"
    },
    {
      "titulo": "Global | Tarifas marítimas",
      "bandera": "",
      "texto": "Última referencia Drewry WCI disponible en esta edición: US$4,609 por FEU al 17 dic. (+6% semanal). El índice no equivale a una tarifa contractual o all-in.",
      "sourceUrl": "https://www.drewry.co.uk/maritime-research-opinion-browser/world-container-index-assessed-by-drewry"
    },
    {
      "titulo": "México | Manzanillo",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "COPOMA comunicó el 22 dic. el restablecimiento de sistemas y la recuperación gradual: primero salida de unidades que estaban dentro del recinto, después ingreso coordinado con terminales. Confirmar citas y flujo antes de enviar camiones.",
      "sourceUrl": "https://www.copoma.com.mx/comunicados/aviso-reanudacion-gradual-de-operaciones-portuarias-22-dic-0952-hrs"
    },
    {
      "titulo": "México | Carga fronteriza",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "T21 reportó filas de 10–12 km y esperas de 6–7 horas en Tijuana el 21 dic. en el contexto del nuevo Aviso de Cruce (AVC). Son datos de esa jornada, no tiempos en vivo.",
      "sourceUrl": "https://t21.com.mx/fallas-en-sistemas-aduaneros-en-mexico-presionan-cadenas-de-suministro-en-cierre-de-2026/"
    },
    {
      "titulo": "México | Incidencias carreteras",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "El reporte de Azteca Noticias del 23 dic. señala tránsito vacacional en México–Querétaro, a la altura de Tepotzotlán. Consultar CAPUFE y Guardia Nacional para confirmar el estado antes de salir.",
      "sourceUrl": "https://www.tvazteca.com/aztecanoticias/ultimas-noticias-en-vivo-de-los-bloqueos-que-afectan-carreteras-en-mexico-hoy-23-de-diciembre/"
    },
    {
      "titulo": "Asia | Qingdao y Ningbo",
      "bandera": "https://flagcdn.com/w40/cn.png",
      "texto": "Informe Kuehne+Nagel del 16–22 dic.: promedio de espera de buques de 2.48 días en Qingdao y 1.28 en Ningbo. Vientos y concentración de llegadas podrían afectar la programación.",
      "sourceUrl": "https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-16-12-2026"
    },
    {
      "titulo": "EE. UU. | LA / Long Beach",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "CV International informó el 22 dic. que persiste congestión terrestre y ferroviaria; parte del volumen se ha trasladado al noroeste del Pacífico, donde también aumenta la presión de capacidad.",
      "sourceUrl": "https://cvinternational.com/global-logistics-update-december-22-2026/"
    },
    {
      "titulo": "Chile–Perú | Carga de proyecto",
      "bandera": "https://flagcdn.com/w40/cl.png",
      "texto": "Diario Financiero reportó el 22 dic. el embarque de 31,105 toneladas de acero hacia Perú desde Puerto Ventanas. La operación evidencia capacidad regional de carga fraccionada y coordinación especializada.",
      "sourceUrl": "https://www.df.cl/empresas/industria/aceros-aza-embarca-mas-de-31-mil-toneladas-de-acero-verde-a-peru-desde"
    },
    {
      "titulo": "EE. UU. | PortMiami",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "Aviso de Seaboard Marine del 21 dic.: interrupción de conexiones ferroviarias por fallas mecánicas; confirmar recuperación y disponibilidad. El aviso no reportó afectación a sus movimientos por camión.",
      "sourceUrl": "https://www.seaboardmarine.com/customer-advisories/service-advisory-portmiami-rail-disruption/"
    },
    {
      "titulo": "México | Carga especializada",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Restricciones SICT para equipos especiales sujetos al permiso: 24, 25, 27 y 31 dic.; 1, 3 y 6 ene. Revisar el horario oficial de los demás días; no aplica a todo el autotransporte.",
      "sourceUrl": "https://www.gob.mx/sict/prensa/anuncia-sict-horarios-de-circulacion-para-el-transporte-de-carga-durante-vacaciones-de-fin-de-ano?idiom=es"
    },
    {
      "titulo": "India–LatAm | Recargo marítimo",
      "bandera": "https://flagcdn.com/w40/in.png",
      "texto": "Maersk anunció el 21 dic. cambios al Emergency Contingency Surcharge (ECS) desde el subcontinente indio hacia la costa oeste de Sudamérica, Caribe y Centroamérica, aplicables desde el 1 ene. de 2027 según su fecha de cálculo de precio. Verificar origen, equipo y contrato.",
      "sourceUrl": "https://www.maersk.com/news/articles/2026/12/21/emergency-contingency-surcharge-indian-subcontinent-latin-america"
    },
    {
      "titulo": "México | Trámites SICT",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Desde el 21 dic. y hasta el 6 ene. rige el periodo de suspensión de determinados trámites administrativos de SICT; consultar días inhábiles y excepciones de la disposición.",
      "sourceUrl": "https://www.gob.mx/sict/prensa/informa-sict-de-la-suspension-de-tramites-a-partir-del-21-de-diciembre-y-hasta-el-6-de-enero"
    },
    {
      "titulo": "Global | Capacidad marítima",
      "bandera": "",
      "texto": "Drewry prevé 7% de cancelaciones de salidas programadas entre el 21 dic. y el 24 ene. en grandes rutas Este–Oeste. La mayoría de los servicios continúa prevista.",
      "sourceUrl": "https://www.drewry.co.uk/supply-chain-advisors/cancelled-sailings-tracker"
    },
    {
      "titulo": "Asia–Europa | Canal de Suez",
      "bandera": "",
      "texto": "Maersk programó la transición gradual de AE2, AE3 y AE1 a Suez: AE3 desde Shanghai el 20 dic. y AE1 el 14 ene.; confirmar ejecución e itinerario, sujeto a cambios.",
      "sourceUrl": "https://www.maersk.com/news/articles/2026/12/03/maersk-asia-pacific-market-update-december"
    },
    {
      "titulo": "Asia–Sudamérica | Servicios marítimos",
      "bandera": "",
      "texto": "Maersk anunció la omisión programada de la salida de Shanghai del 20 dic. hacia la costa este latinoamericana; confirmar la siguiente salida y transición al servicio dedicado.",
      "sourceUrl": "https://www.maersk.com/es-mx/news/articles/2026/12/08/latin-america-market-update-december"
    },
    {
      "titulo": "Brasil | Puertos",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "El informe de Maersk del 8 dic. describió presión temporal en terminales del sur de Brasil por patios, accesos, clima y congestión. Confirmar condiciones actuales y ventanas.",
      "sourceUrl": "https://www.maersk.com/es-mx/news/articles/2026/12/08/latin-america-market-update-december"
    },
    {
      "titulo": "Calendario | Próximos hitos",
      "bandera": "",
      "texto": "24, 25, 27 y 31 dic.; 1, 3 y 6 ene.: restricciones SICT. 1 ene.: nuevo ECS India–LatAm; 1 y 15 ene.: alzas spot transpacíficas previstas según CVI. 14 ene.: salida AE1 prevista hacia Suez. 24 ene.: fin de la previsión Drewry. 6 feb.: Año Nuevo Lunar.",
      "sourceUrl": "https://www.gob.mx/sict/prensa/anuncia-sict-horarios-de-circulacion-para-el-transporte-de-carga-durante-vacaciones-de-fin-de-ano?idiom=es"
    },
    {
      "titulo": "EE. UU. | Savannah",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "ContainerSignal informó el 17 dic. que Savannah registró 503,499 TEU en noviembre (+13.6% interanual). Confirmar disponibilidad de citas y capacidad terrestre."
    },
    {
      "titulo": "Europa | Documentación marítima",
      "bandera": "https://flagcdn.com/w40/eu.png",
      "texto": "Maersk anunció el 14 dic. cambios desde el 15 para solicitudes por correo de modificaciones y liberación de conocimientos de embarque en Benelux, DACH y Polonia. Confirmar el canal autorizado con la naviera."
    },
    {
      "titulo": "Brasil | Guarulhos",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "La recepción se reanudó el 12 de diciembre tras la suspensión temporal. Según cifras del operador divulgadas ese día, la ocupación del terminal disminuyó del 94% al 81%, pero el volumen acumulado continúa elevado."
    },
    {
      "titulo": "Global | Horarios festivos",
      "bandera": "",
      "texto": "Maersk anunció el 14 dic. cierre de su oficina de Ciudad de México los días 25 dic. y 1 ene. Confirmar horarios de terminales, citas y plazos documentales con cada operador."
    },
    {
      "titulo": "México | IMMEX",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "La SCJN resolvió el 7 de diciembre que, en determinadas operaciones de retorno virtual, el adquirente mexicano debe retener el IVA por la compra a un residente extranjero sin establecimiento permanente, además del IVA por importación definitiva. Index precisó que el fallo analiza operaciones V5 bajo reglas de 2012–2018, no las transferencias habituales V1 ni todas las exportaciones físicas."
    },
    {
      "titulo": "Europa | Róterdam",
      "bandera": "https://flagcdn.com/w40/nl.png",
      "texto": "El reporte del 9 dic. indica reapertura de accesos a Maasvlakte tras el incidente del 6 dic. y recuperación gradual de terminales. Confirmar citas y capacidad."
    },
    {
      "titulo": "Francia | Remolcadores",
      "bandera": "https://flagcdn.com/w40/fr.png",
      "texto": "FleetIntel informó el 16 de diciembre que el paro no se reanudó el día 15 y que los remolcadores trabajaban normalmente. El preaviso sindical sigue vigente, sin convocatoria activa al corte del reporte. Fuente: FleetIntel, 16 dic."
    },
    {
      "titulo": "Panamá | Calado Neopanamax",
      "bandera": "https://flagcdn.com/w40/pa.png",
      "texto": "La Autoridad del Canal anunció un máximo de 14.94 m (49 pies) desde el 27 de diciembre por bajas precipitaciones. Verificar límites de carga con naviera."
    },
    {
      "titulo": "Filipinas | Manila",
      "bandera": "https://flagcdn.com/w40/ph.png",
      "texto": "Reporte del 10 dic.: contenedores llenos de importación ocupan aproximadamente 73% del patio de MICT, frente a una distribución de diseño de 55%. Posibles dificultades para devolución de vacíos."
    },
    {
      "titulo": "Global | Riesgo climático",
      "bandera": "",
      "texto": "El ITF publicó el 10 dic. una alerta sobre posibles efectos de un El Niño muy fuerte en redes marítimas, aéreas y terrestres. Es una advertencia de riesgo, no una confirmación de cierres."
    },
    {
      "titulo": "Sudáfrica | Recuperación de terminales",
      "bandera": "https://flagcdn.com/w40/za.png",
      "texto": "El 10 de diciembre se informó una recuperación de aproximadamente 85% de capacidad en Transnet. En Ciudad del Cabo se reportaron esperas de hasta tres días para transportistas el 11; el operador fijó el 14 como objetivo de recuperación de sistemas, aún sin confirmación de cumplimiento. No se ha verificado una actualización posterior."
    },
    {
      "titulo": "España | Las Palmas",
      "bandera": "https://flagcdn.com/w40/es.png",
      "texto": "Acuerdo del 1 dic.: paro aplazado hasta el 31 de enero de 2027. Confirmar recuperación de retiros y entregas."
    },
    {
      "titulo": "Europa | Reino Unido e Irlanda",
      "bandera": "https://flagcdn.com/w40/gb.png",
      "texto": "Maersk informó el 14 de diciembre que London Gateway, Tilbury y Southampton no aceptaban contenedores secos vacíos y que Felixstowe tenía capacidad muy limitada para determinados equipos. El aviso corresponde a la operación de esta naviera; confirmar condiciones vigentes."
    },
    {
      "titulo": "Europa | Carga aérea",
      "bandera": "https://flagcdn.com/w40/eu.png",
      "texto": "Maersk advierte capacidad ajustada para diciembre por demanda estacional y tecnológica. Reservar embarques críticos con anticipación."
    },
    {
      "titulo": "India | Nhava Sheva",
      "bandera": "https://flagcdn.com/w40/in.png",
      "texto": "Última referencia disponible: espera de buques de 2.56 días al 1 dic.; revalidar con terminal."
    },
    {
      "titulo": "Colombia | Cartagena",
      "bandera": "https://flagcdn.com/w40/co.png",
      "texto": "Riesgo de demoras en conexiones feeder por incidencias intermodales."
    }
  ],
  "metricas": [
    {
      "indicador": "Tijuana · espera reportada",
      "valor": "6–7 h",
      "tendencia": "21 dic. · T21 · no es medición en vivo"
    },
    {
      "indicador": "Qingdao · espera de buques",
      "valor": "2.48 días",
      "tendencia": "Promedio 7 días · Kuehne+Nagel 16–22 dic."
    },
    {
      "indicador": "Amberes y Bremerhaven",
      "valor": ">90%",
      "tendencia": "Utilización patios · informe SEACO 22 dic."
    },
    {
      "indicador": "Chile–Perú · carga de acero",
      "valor": "31,105 t",
      "tendencia": "Puerto Ventanas · reporte 22 dic."
    },
    {
      "indicador": "Drewry WCI global",
      "valor": "US$4,609",
      "tendencia": "por FEU · +6% semanal · 17 dic."
    },
    {
      "indicador": "Shanghai–Róterdam",
      "valor": "US$4,869",
      "tendencia": "por FEU · +15% semanal · Drewry 17 dic."
    },
    {
      "indicador": "Shanghai–Génova",
      "valor": "US$6,670",
      "tendencia": "por FEU · +15% semanal · Drewry 17 dic."
    },
    {
      "indicador": "Shanghai–Los Ángeles",
      "valor": "US$6,316",
      "tendencia": "por FEU · −3% semanal · Drewry 17 dic."
    },
    {
      "indicador": "Shanghai–Nueva York",
      "valor": "US$7,660",
      "tendencia": "por FEU · +4% semanal · Drewry 17 dic."
    },
    {
      "indicador": "Drewry · Intra-Asia",
      "valor": "US$1,542",
      "tendencia": "por FEU · +1% semanal · 17 dic."
    },
    {
      "indicador": "Drewry · salidas canceladas",
      "valor": "7%",
      "tendencia": "Previsión 18 dic. · 21 dic.–24 ene."
    },
    {
      "indicador": "Global · volumen portuario",
      "valor": "−3.2%",
      "tendencia": "mensual en octubre · +3.5% interanual · Drewry 21 dic."
    },
    {
      "indicador": "Manila · patio de importación",
      "valor": "73%",
      "tendencia": "Reporte 10 dic. · contenedores llenos"
    },
    {
      "indicador": "Panamá · calado Neopanamax",
      "valor": "14.94 m",
      "tendencia": "Desde 27 dic. · aviso ACP"
    },
    {
      "indicador": "Guarulhos · ocupación terminal",
      "valor": "81%",
      "tendencia": "Reporte 12 dic. · antes 94%"
    },
    {
      "indicador": "Savannah · volumen noviembre",
      "valor": "503,499 TEU",
      "tendencia": "+13.6% interanual · reporte 17 dic."
    }
  ],
  "recomendaciones": [
    "México: verificar que los pedimentos sean válidos y confirmar citas y condiciones de acceso antes del despacho.",
    "Manzanillo: coordinar la recuperación de retiros con terminales; prever tiempo adicional por rezago.",
    "Chile: confirmar reapertura efectiva de citas y despachos en STI, y recaladas de carga refrigerada hacia Asia.",
    "Alemania: verificar la recuperación de los sistemas intermodales y alternativas de devolución de vacíos.",
    "Transpacífico: anticipar reservas de enero y revalidar tarifas y escalas antes del Año Nuevo Lunar.",
    "Norte de Europa: monitorear ocupación, conexiones intermodales y disponibilidad de citas.",
    "México: programar carga especializada conforme al calendario oficial de SICT, incluidos festivos.",
    "India–LatAm: verificar aplicación del recargo ECS desde el 1 de enero según equipo, origen y contrato.",
    "Asia–Sudamérica: confirmar siguiente salida y servicio tras los cambios de diciembre.",
    "EE. UU.: revisar conexiones interiores y días libres en LA/Long Beach.",
    "Asia–Europa: verificar itinerarios efectivos durante la transición a Suez.",
    "Fin de año: confirmar horarios de terminales, aduanas y citas con cada operador.",
    "Revalidar cotizaciones: índices y recargos de referencia no equivalen a tarifas all-in.",
    "PortMiami: confirmar estatus ferroviario con el operador antes de comprometer entregas."
  ]
};
const retrasos = [
  {
    "puerto": "México · Manzanillo",
    "tiempo": "22 dic. · aviso COPOMA",
    "estado": "Sistemas aduaneros restablecidos; reanudación gradual con prioridad a salida de unidades. Confirmar citas y rezago."
  },
  {
    "puerto": "México · Tijuana",
    "tiempo": "6–7 h · 21 dic.",
    "estado": "Esperas reportadas por T21; referencia histórica, no tiempo actual."
  },
  {
    "puerto": "Chile · San Antonio (STI)",
    "tiempo": "22 dic. · acuerdo",
    "estado": "STI anunció reanudación normal desde el tercer turno; confirmar recuperación de citas, despachos e itinerarios."
  },
  {
    "puerto": "Alemania · DB Intermodal Services",
    "tiempo": "22 dic. · aviso Kuehne+Nagel",
    "estado": "Falla de sistemas desde el 21 dic. afecta operaciones con vacíos; verificar recuperación."
  },
  {
    "puerto": "China · Qingdao",
    "tiempo": "2.48 días · 16–22 dic.",
    "estado": "Promedio de espera de buques de 7 días; congestión y afectaciones por viento."
  },
  {
    "puerto": "China · Ningbo",
    "tiempo": "1.28 días · 16–22 dic.",
    "estado": "Promedio de espera de buques de 7 días; concentración de llegadas."
  },
  {
    "puerto": "Europa · Amberes / Bremerhaven",
    "tiempo": ">90% · informe 22 dic.",
    "estado": "Utilización de patios según SEACO; no tiempo de espera."
  },
  {
    "puerto": "China · Shanghai",
    "tiempo": "22 dic. · CV International",
    "estado": "Congestión y aumento de espera; validar itinerarios y citas."
  },
  {
    "puerto": "EE. UU. · LA / Long Beach",
    "tiempo": "22 dic. · CV International",
    "estado": "Persisten presiones en transporte terrestre y ferroviario; sin nuevo conteo de contenedores."
  },
  {
    "puerto": "EE. UU. · PortMiami",
    "tiempo": "21 dic. · aviso Seaboard Marine",
    "estado": "Interrupción ferroviaria por falla mecánica y capacidad limitada fuera del puerto. Transporte por camión no afectado por esta incidencia según el operador."
  },
  {
    "puerto": "Sudáfrica · Transnet",
    "tiempo": "10 dic. · ≈85% capacidad",
    "estado": "Recuperación gradual; en Ciudad del Cabo persisten demoras según reporte 11 dic. Objetivo de sistemas 14 dic. pendiente de confirmar."
  },
  {
    "puerto": "España · Las Palmas",
    "tiempo": "1 dic. · acuerdo",
    "estado": "Paro aplazado; confirmar recuperación."
  },
  {
    "puerto": "Francia · Le Havre",
    "tiempo": "2.33 días · 1 dic.",
    "estado": "Espera histórica al 1 dic.; remolcadores operaban normalmente según reporte del 16 dic., con preaviso vigente."
  },
  {
    "puerto": "EE. UU. · Houston",
    "tiempo": "7 días · 1 dic.",
    "estado": "Permanencia ferroviaria media."
  },
  {
    "puerto": "Europa · Róterdam",
    "tiempo": "1.81 días · 1 dic.",
    "estado": "Espera histórica al 1 dic.; informe del 9 dic. indica reapertura de accesos a Maasvlakte y recuperación gradual."
  },
  {
    "puerto": "India · Nhava Sheva",
    "tiempo": "2.56 días · 1 dic.",
    "estado": "Espera media de buques."
  },
  {
    "puerto": "Sudáfrica · Durban",
    "tiempo": "8 días · 1 dic.",
    "estado": "Espera histórica al 1 dic., anterior al incidente cibernético; no refleja recuperación actual."
  },
  {
    "puerto": "Colombia · Cartagena",
    "tiempo": "1.07 días · 1 dic.",
    "estado": "Espera media de buques."
  },
  {
    "puerto": "Países Bajos · Róterdam RWG",
    "tiempo": "80–85% · semana 50",
    "estado": "Ocupación de patio, no tiempo de espera."
  },
  {
    "puerto": "Reino Unido · London Gateway / Tilbury / Southampton",
    "tiempo": "14 dic. · aviso Maersk",
    "estado": "Restricción de devolución de secos vacíos; confirmar vigencia y alternativas."
  },
  {
    "puerto": "México · Lázaro Cárdenas",
    "tiempo": "Revalidar",
    "estado": "Sin dato nuevo verificado para esta edición."
  }
];
// Imágenes de portada ilustrativas; no representan necesariamente los incidentes del día.

// ======================================================
// NO EDITAR DEBAJO DE ESTA LÍNEA
// ======================================================

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F3F5F7] text-[#111111]">
      {/* ENCABEZADO */}
      <section className="bg-[#003C6F] text-white">
        <div className="mx-auto max-w-7xl px-6 py-8 md:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between md:gap-12">
            <div>
              <div className="inline-flex">
                <Image
                  src="/Vector Logo White (1).png"
                  alt="Vector Global Logistics"
                  width={260}
                  height={80}
                  priority
                  className="h-auto w-[220px] md:w-[260px]"
                />
              </div>
            </div>

            <div className="md:text-right">
              <p className="text-xs tracking-[0.15em] text-white/60">
                RADAR LOGÍSTICO GLOBAL
              </p>
              <p className="mt-1 font-semibold">{brief.fecha}</p>
            </div>
          </div>

          <div className="max-w-4xl py-12 md:py-14">
            <p className="mb-4 text-sm font-bold tracking-[0.18em] text-[#FF3E32]">
              ACTUALIZACIÓN LOGÍSTICA GLOBAL DE HOY
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
              Lo que está moviendo la logística global hoy
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/75">
              {brief.subtitulo}
            </p>
          </div>
        </div>
      </section>

      {/* PRINCIPALES NOTICIAS */}
      <section className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="mb-8">
          <p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">
            PRINCIPALES NOTICIAS
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#003C6F]">
            Lo más relevante de hoy
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {brief.noticias.map((item, index) => (
            <article
              key={item.titular}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
            >
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <img
                  src={item.imagen}
                  alt={item.titular + " · imagen ilustrativa"}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
                {"fotoUrl" in item && "fotoCredito" in item && item.fotoCredito ? <a href={String(item.fotoUrl)} target="_blank" rel="noopener noreferrer" className="absolute bottom-1 right-2 rounded bg-black/50 px-1.5 py-0.5 text-[9px] text-white">{String(item.fotoCredito)}</a> : null}
              </div>

              <div className="p-7">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-bold tracking-[0.16em] text-[#FF3E32]">
                      {"bandera" in item && item.bandera ? (
                        <img
                          src={item.bandera}
                          alt=""
                          className="h-3 w-5 rounded-[2px] object-cover shadow-sm"
                        />
                      ) : null}
                      <span>{item.region}</span>
                    </p>

                    <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-[#003C6F]">
                      {item.modo}
                    </p>
                  </div>

                  <span className="text-4xl font-bold text-[#DAEBF5]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="text-2xl font-bold leading-tight">
                  {item.titular}
                </h3>

                <p className="mt-4 text-sm leading-6 text-gray-600">{item.dato}</p>
                <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-[#003C6F] underline">Consultar fuente ↗</a>

                <div className="mt-5 border-t border-gray-200 pt-4">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#003C6F]">
                    POR QUÉ IMPORTA
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    {item.impacto}
                  </p>
                </div>

                <div className="mt-4 rounded-xl bg-[#F3F5F7] p-4">
                  <p className="text-xs font-bold tracking-[0.14em] text-[#FF3E32]">
                    ACCIÓN RECOMENDADA
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-700">
                    {item.accion}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LO QUE ESTAMOS MONITOREANDO */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
          <p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">
            LO QUE ESTAMOS MONITOREANDO
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#003C6F]">
            Qué más estamos vigilando
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {brief.vigilancia.map((item) => (
              <div
                key={item.titulo}
                className="rounded-xl border border-gray-200 p-6"
              >
                <h3 className="flex items-center gap-2 font-bold text-[#003C6F]">
                  {item.titulo.startsWith("Calendario |") ? (
                    <span role="img" aria-label="Calendario global" className="text-lg">🌍</span>
                  ) : "bandera" in item && item.bandera ? (
                    <img
                      src={item.bandera}
                      alt=""
                      className="h-3.5 w-5 rounded-[2px] object-cover shadow-sm"
                    />
                  ) : null}
                  <span>{item.titulo}</span>
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-600">{item.texto}</p>
                {"sourceUrl" in item && item.sourceUrl ? <a href={String(item.sourceUrl)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-xs font-semibold text-[#003C6F] underline">Consultar fuente ↗</a> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TABLA DE RETRASOS PORTUARIOS */}
      <section className="bg-white"><div className="mx-auto max-w-7xl px-6 py-14 md:px-10"><p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">OPERACIÓN LOGÍSTICA · CORTE 23 DE DICIEMBRE</p><h2 className="mt-3 text-3xl font-bold text-[#003C6F]">Estado de puertos y conexiones</h2><p className="mt-3 max-w-4xl text-sm leading-6 text-gray-600">Referencias históricas y avisos operativos de diciembre, con fechas específicas según se indica. No son mediciones en vivo. Las cifras indicativas y restricciones deben validarse con terminal y naviera antes de comprometer ETA.</p><div className="mt-7 overflow-x-auto rounded-2xl border border-gray-200"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#003C6F] text-white"><tr><th className="p-4">País / puerto</th><th className="p-4">Fecha o dato</th><th className="p-4">Estado e interpretación</th></tr></thead><tbody>{retrasos.map((r,i)=><tr key={r.puerto} className={i%2===0?"bg-[#F3F5F7]":"bg-white"}><td className="p-4 font-bold text-[#003C6F]">{r.puerto}</td><td className="p-4 font-semibold">{r.tiempo}</td><td className="p-4 text-gray-600">{r.estado}</td></tr>)}</tbody></table></div></div></section>

      {/* MÉTRICAS CLAVE */}
      <section className="bg-[#F3F5F7]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
          <p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">
            MÉTRICAS CLAVE
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#003C6F]">
            Los números, explicados
          </h2>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {brief.metricas.map((item) => (
              <div key={item.indicador} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <p className="text-xs font-bold tracking-[0.12em] text-[#FF3E32]">{item.indicador}</p>
                <p className="mt-3 text-2xl font-bold text-[#003C6F]">{item.valor}</p>
                <p className="mt-2 text-sm text-gray-600">{item.tendencia}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACCIONES RECOMENDADAS */}
      <section className="bg-[#003C6F] text-white">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
          <p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">
            ACCIONES RECOMENDADAS
          </p>

          <h2 className="mt-3 text-3xl font-bold">
            Qué deberían considerar hoy los equipos de cadena de suministro
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {brief.recomendaciones.map((item, index) => (
              <div
                key={item}
                className="flex gap-4 rounded-xl border border-white/15 p-5"
              >
                <span className="font-bold text-[#FF3E32]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="leading-6 text-white/80">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CÓMO PUEDE APOYAR VECTOR */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:px-10 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">
              CÓMO PUEDE APOYAR VECTOR
            </p>

            <h2 className="mt-3 text-3xl font-bold leading-tight text-[#003C6F]">
              Cuando las condiciones cambian, tu estrategia logística también
              debe poder adaptarse.
            </h2>
          </div>

          <div>
            <p className="text-lg leading-8 text-gray-600">
              Vector Global Logistics ayuda a las empresas a evaluar
              alternativas de transporte aéreo, marítimo y terrestre,
              identificar embarques críticos y desarrollar soluciones
              orientadas a proteger la continuidad de la cadena de suministro.
            </p>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              Nuestro equipo analiza cada operación para encontrar alternativas
              que respondan a las necesidades específicas de tiempo, capacidad,
              ruta y tipo de carga.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 text-sm font-semibold text-[#003C6F] md:grid-cols-3">
              <div className="rounded-lg bg-[#F3F5F7] p-4">Transporte aéreo</div>
              <div className="rounded-lg bg-[#F3F5F7] p-4">Transporte marítimo</div>
              <div className="rounded-lg bg-[#F3F5F7] p-4">Transporte terrestre</div>
              <div className="rounded-lg bg-[#F3F5F7] p-4">Cruce fronterizo</div>
              <div className="rounded-lg bg-[#F3F5F7] p-4">Carga expedita</div>
              <div className="rounded-lg bg-[#F3F5F7] p-4">Carga crítica</div>
            </div>

            <a
              href="https://vectorgl.com/contact-us/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-[#FF3E32] px-7 py-4 font-bold text-white transition hover:opacity-90"
            >
              Contacta a nuestro equipo →
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#111111] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm md:flex-row md:items-center md:justify-between md:px-10">
          <div>
            <strong>Vector Global Logistics</strong>
            <p className="mt-1 text-white/60">vectorgl.com</p>
          </div>

          <span className="max-w-xl text-white/60 md:text-right">
            Actualización: miércoles 23 de diciembre de 2026. Las restricciones pueden cambiar; las tarifas no son cotizaciones all-in.</span>
        </div>
      </footer>
    </main>
  );
}
