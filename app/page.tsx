import Image from "next/image";

// DATOS EDITABLES — CORTE 28 DICIEMBRE 2026
const brief = {
  "fecha": "lunes 28 de diciembre de 2026",
  "titulo": "Vector Global Logistics | Radar Logístico Global",
  "subtitulo": "Alerta principal: tormentas invernales afectan vuelos en Estados Unidos, con riesgo para conexiones de carga aérea. Manzanillo amplía horarios de importación del 28 al 30; Panamá ajusta calado Neopanamax; San Antonio publica su programación documental. Monitoreamos el cierre de año y los recargos de enero.",
  "noticias": [
    {
      "region": "EE. UU. · CARGA AÉREA",
      "modo": "ALTA · CANCELACIONES Y RETRASOS",
      "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/San_Francisco_International_Airport_-_aerial_photo.jpg/1280px-San_Francisco_International_Airport_-_aerial_photo.jpg",
      "bandera": "https://flagcdn.com/w40/us.png",
      "titular": "Tormentas en EE. UU.: más de 800 vuelos cancelados",
      "dato": "Associated Press informó que FlightAware registró más de 800 cancelaciones y 1,100 demoras durante la mañana del 28 de diciembre, con afectaciones en Nueva York, Boston y Washington D. C. El mal tiempo también afecta la costa oeste: la FAA reportó demoras promedio de 90 minutos para llegadas a San Francisco. Son cifras de vuelos en general, no exclusivamente de carga.",
      "impacto": "Riesgo de pérdida de conexiones, reprogramaciones y retrasos en embarques aéreos, incluidos los que utilizan capacidad en vuelos de pasajeros o conexiones en EE. UU. El alcance depende de la aerolínea y ruta.",
      "accion": "Confirmar itinerarios y disponibilidad con aerolíneas; prever conexiones alternativas para carga crítica y actualizar ETA con clientes conforme a los avisos operativos.",
      "fotoCredito": "Archivo SFO, 2015 · Russss · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:San_Francisco_International_Airport_-_aerial_photo.jpg",
      "sourceUrl": "https://apnews.com/article/3c6b66334a3cbdc896a82e4e8771250b"
    },
    {
      "region": "MÉXICO · MANZANILLO",
      "modo": "ALTA · VENTANA OPERATIVA",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Tractor-semitrailer-semitrailer.jpg",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "titular": "Manzanillo: importación con horario de 24 horas",
      "dato": "COPOMA comunicó un esquema especial del 28 al 30 de diciembre con operación de importación de 24 horas en las zonas norte y sur, con capacidad reducida durante la noche. SSA Marine anunció citas durante las 24 horas de esas fechas.",
      "impacto": "La ventana permite distribuir despachos antes del cierre de Año Nuevo; la capacidad nocturna es limitada y no garantiza que se eliminen los rezagos.",
      "accion": "Coordinar anticipadamente citas, disponibilidad de unidades y validación documental. Priorizar despachos diurnos y confirmar condiciones con la terminal.",
      "fotoCredito": "Archivo Campeche, 2005 · M.J. Lewandowski · CC BY-SA 3.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Tractor-semitrailer-semitrailer.jpg",
      "sourceUrl": "https://copoma.com.mx/comunicados/aviso-esquema-aduana-manzanillo-cierre-de-ano-17-dic"
    },
    {
      "region": "PANAMÁ · CANAL INTEROCEÁNICO",
      "modo": "ALTA · LÍMITE DE CALADO",
      "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Agua_Clara_Locks_09_2019_0752.jpg/1280px-Agua_Clara_Locks_09_2019_0752.jpg",
      "bandera": "https://flagcdn.com/w40/pa.png",
      "titular": "Canal de Panamá: entra en vigor el nuevo calado",
      "dato": "La Autoridad del Canal fijó un máximo autorizado de 49 pies (14.94 m) para buques que cruzan esclusas Neopanamax desde el 27 de diciembre, por los niveles proyectados del lago Gatún y la escasez de lluvias.",
      "impacto": "Las restricciones pueden modificar la capacidad de carga de algunos buques; el ajuste de calado no significa el cierre del canal ni una reducción automática del número de tránsitos.",
      "accion": "Verificar con naviera el peso aceptado, el itinerario y los posibles recargos o ajustes de capacidad antes de confirmar embarques.",
      "fotoCredito": "Archivo Agua Clara, 2019 · Mariordo (Mario Roberto Durán Ortiz) · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Agua_Clara_Locks_09_2019_0752.jpg",
      "sourceUrl": "https://pancanal.com/canal-de-panama-anuncia-ajuste-de-calado-como-parte-de-la-estrategia-hidrica-operacional/"
    }
  ],
  "vigilancia": [
    {
      "titulo": "EE. UU. | Aeropuertos del noreste",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "La FAA señaló el 28 dic. condicionantes por viento, baja visibilidad y techos de nubes bajos en Nueva York, Boston, Filadelfia y el área de Washington. Vigilar anuncios de gestión del tráfico y confirmar cada conexión; las medidas pueden cambiar.",
      "sourceUrl": "https://www.fly.faa.gov/adv/adv_spt"
    },
    {
      "titulo": "Chile | San Antonio · programación del 28 al 30",
      "bandera": "https://flagcdn.com/w40/cl.png",
      "texto": "Hanseatic Global Terminals (AEP) publicó el 26 dic. la programación de atención del 28 al 30. Para STI contempla entrega de tarjetones en operaciones programadas; DP World también tiene ventanas de gate pass. La programación está sujeta a condiciones del puerto. Confirmar horario de atención, cupo, retiro y entrega de contenedores; coordinar con operador y naviera.",
      "sourceUrl": "https://www.aep.cl/horario-visacion-sai/"
    },
    {
      "titulo": "México | Manzanillo · cierre de Año Nuevo",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "El esquema festivo publicado el 13 dic. contempla ruta fiscal de 06:00 a 13:00 el 31 dic., seguida de suspensión de servicios hasta las 00:00 del 2 ene. Confirmar cambios con terminal y aduana.",
      "sourceUrl": "https://www.copoma.com.mx/comunicados/aviso-horarios-aduana-manzanillo-fin-de-ano"
    },
    {
      "titulo": "México | Manifestación de Valor Electrónica",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Según la tercera modificación a las RGCE 2026 publicada el 23 nov., el calendario prevé transmisión de MVE para importación temporal desde el 1 ene. y definitiva desde el 15 ene. de 2027. Revalidar normativa vigente y preparar documentación con el agente aduanal.",
      "sourceUrl": "https://sidof.segob.gob.mx/notas/docFuente/5804604"
    },
    {
      "titulo": "Perú | Oleaje anómalo",
      "bandera": "https://flagcdn.com/w40/pe.png",
      "texto": "La DHN emitió el aviso 57-26 válido del 27 al 28 dic. con normalización progresiva prevista desde el domingo 27 en centro y sur, y el lunes 28 en el norte. No confirma cierres portuarios ni reapertura efectiva; verificar con terminal.",
      "sourceUrl": "https://www.dhn.mil.pe/portal/avisos-especiales/5384"
    },
    {
      "titulo": "Brasil | Santos · operación de fin de año",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "La Autoridad Portuaria anunció equipos administrativos reducidos del 28 al 30 dic.; cierre administrativo el 31 dic. y 1 ene. El puerto opera, salvo suspensión programada del ingreso y salida de cargueros entre las 19:00 del 31 dic. y las 07:00 del 1 ene.",
      "sourceUrl": "https://www.portodesantos.com.br/2026/12/14/atendimentos-administrativos-da-aps-terao-regime-especial-no-final-do-ano-3/"
    },
    {
      "titulo": "Panamá | Reservas de tránsito",
      "bandera": "https://flagcdn.com/w40/pa.png",
      "texto": "gCaptain informó el 15 dic. que se asignaron los 558 cupos del programa de reserva a largo plazo del 3 ene. al 3 abr. de 2027. Esta cifra no corresponde a todos los cupos del canal ni implica que no existan otras modalidades de reserva.",
      "sourceUrl": "https://gcaptain.com/exclusive-panama-canal-sells-out-long-term-slots-through-early-april-as-drought-risks-mount/"
    },
    {
      "titulo": "EE. UU. | San Francisco · carga aérea",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "FAA informó el 28 dic., a las 15:26 UTC, demoras promedio de 90 minutos para vuelos con destino SFO por viento. El programa afecta llegadas en general, no es una medición exclusiva de carga. Confirmar itinerario y conexiones con aerolínea.",
      "sourceUrl": "https://www.fly.faa.gov/fly/flyfaa/flyfaaindex?ARPT=SFO&p=0"
    },
    {
      "titulo": "Chile | San Antonio · recuperación STI",
      "bandera": "https://flagcdn.com/w40/cl.png",
      "texto": "El 23 dic. La Nación confirmó acuerdo entre STI y sindicato para terminar la huelga. La programación documental publicada el 26 dic. indica ventanas para la nueva semana; confirmar recuperación de rezagos.",
      "sourceUrl": "https://www.lanacion.cl/sti-y-sindicato-alcanzan-acuerdo-y-ponen-fin-a-huelga-legal-en-puerto-de-san-antonio/"
    },
    {
      "titulo": "Brasil | Santos · recuperación",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "Everstream reportó el 23 dic. que al 15 de diciembre se había restablecido más del 90% de los sistemas afectados por el incidente informático de noviembre. Confirmar disponibilidad de servicios y liberación de carga.",
      "sourceUrl": "https://www.everstream.ai/risk-centers/port-congestion-report-23-december-2026/"
    },
    {
      "titulo": "Asia–Europa | Recargo PSS",
      "bandera": "",
      "texto": "Maersk anunció el 14 dic. nuevos niveles PSS desde el 1 ene. de 2027: US$1,000 por 20 pies y US$2,000 por 40/45 pies en su servicio Lejano Oriente–norte de Europa. Revalidar contrato y fecha de cálculo.",
      "sourceUrl": "https://www.maersk.com/fr-fr/news/articles/2026/12/14/pss-update-far-east-asia-to-north-europe-jan"
    },
    {
      "titulo": "ASIA | Transpacífico",
      "bandera": "https://flagcdn.com/w40/cn.png",
      "texto": "CV International informó el 22 dic. alzas spot desde el 15, con nuevos incrementos previstos el 1 y 15 ene. y presión de espacio antes del Año Nuevo Lunar. Confirmar con naviera.",
      "sourceUrl": "https://cvinternational.com/global-logistics-update-december-22-2026/"
    },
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
      "texto": "La última publicación WCI localizada en Drewry al corte de esta edición sigue siendo la del 17 dic.: US$4,609 por contenedor de 40 pies (+6% semanal). No es una cotización all-in.",
      "sourceUrl": "https://www.drewry.co.uk/trackers-and-indices/latest-trackers-and-indices/world-container-index-assessed-by-drewry"
    },
    {
      "titulo": "México | Manzanillo",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Del 28 al 30 dic. aplica la ampliación de importación a 24 horas anunciada por COPOMA; el turno nocturno opera con carriles limitados. SSA Marine informó citas las 24 horas de esas fechas. Verificar programación y vigencia.",
      "sourceUrl": "https://copoma.com.mx/comunicados/aviso-esquema-aduana-manzanillo-cierre-de-ano-17-dic"
    },
    {
      "titulo": "México | Carga fronteriza",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Último reporte localizado: Animal Político, 24 dic., con filas mayores de 11 km y esperas de hasta seis horas según CCE y Canacar. No se verificó que ese rezago continúe el 28; confirmar estatus del AVC antes del despacho.",
      "sourceUrl": "https://grupoanimal.mx/baja-california/economia/aduana-tijuana-esperas-seis-horas-fallas-avc-canacar-anam"
    },
    {
      "titulo": "México | Incidencias carreteras",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "N+ reportó el 28 dic., con avisos de CAPUFE y Guardia Nacional, cierres parciales por accidentes en México–Querétaro y Uruapan–Lázaro Cárdenas. Confirmar evolución y ruta antes de salir; no es un reporte en vivo.",
      "sourceUrl": "https://www.nmas.com.mx/movilidad/carreteras-bloqueadas-en-mexico-este-lunes-28-de-diciembre-de-2026/"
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
      "texto": "El informe de Green Worldwide del 23 dic. cita un promedio de permanencia de contenedores ferroviarios de 10.26 días en noviembre en el sur de California, frente a 8.16 en octubre. El Puerto de Los Ángeles registró un máximo histórico para noviembre.",
      "sourceUrl": "https://www.greenworldwide.com/freight-market-update-week-52-2026/"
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
      "texto": "Durante los días 28, 29 y 30 dic. los equipos especiales con permiso SICT deben respetar los horarios aplicables por tipo de carretera. No pueden circular el 31 dic. ni el 1, 3 y 6 ene. Consultar disposición oficial; no aplica a todo el autotransporte.",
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
      "texto": "28–30 dic.: Manzanillo, importación 24 h con capacidad nocturna reducida. 31 dic.; 1, 3 y 6 ene.: restricciones SICT para equipos especiales. 1 ene.: PSS Maersk Asia–Europa, ECS India–LatAm y fecha prevista MVE temporal. 15 ene.: fecha prevista MVE definitiva y alzas spot transpacíficas. 14 ene.: salida AE1 prevista vía Suez. 6 feb.: Año Nuevo Lunar.",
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
      "titulo": "México | Horarios festivos de naviera",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Maersk anunció cierre de su oficina de Ciudad de México a las 13:30 del 31 dic. y cierre el 1 ene. Confirmar horarios operativos y fechas documentales de cada naviera.",
      "sourceUrl": "https://www.maersk.com/pt-br/news/articles/2026/12/14/mexico-office-holiday-hours-and-shipping-deadlines"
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
      "texto": "Desde el 27 dic. está previsto el límite de 14.94 m (49 pies) según aviso de la Autoridad del Canal. Verificar capacidad y peso aceptado por naviera.",
      "sourceUrl": "https://pancanal.com/canal-de-panama-anuncia-ajuste-de-calado-como-parte-de-la-estrategia-hidrica-operacional/"
    },
    {
      "titulo": "Filipinas | Restricciones de reservas",
      "bandera": "https://flagcdn.com/w40/ph.png",
      "texto": "Hapag-Lloyd mantiene anunciada la suspensión de nuevas reservas a Manila, Batangas y Subic Bay hasta el 31 dic. debido a congestión y limitación de depósitos. No es un cierre general de puertos; confirmar alternativas y vigencia.",
      "sourceUrl": "https://www.hapag-lloyd.com/en/services-information/offices-localinfo/local-news/2026/09/philippines--booking-suspension-for-manila--batangas-and-subic-b.html"
    },
    {
      "titulo": "Global | Riesgo climático",
      "bandera": "",
      "texto": "El ITF publicó el 10 dic. una alerta sobre posibles efectos de un El Niño muy fuerte en redes marítimas, aéreas y terrestres. Es una advertencia de riesgo, no una confirmación de cierres."
    },
    {
      "titulo": "Sudáfrica | Recuperación de terminales",
      "bandera": "https://flagcdn.com/w40/za.png",
      "texto": "Transnet levantó la fuerza mayor el 17 dic. y confirmó sus terminales de contenedores operativas. Everstream reportó el 23 dic. que Durban todavía presenta congestión; confirmar retiros y conexiones.",
      "sourceUrl": "https://www.transnet.net/getFile.ashx?id=37099"
    },
    {
      "titulo": "España | Las Palmas",
      "bandera": "https://flagcdn.com/w40/es.png",
      "texto": "Acuerdo del 1 dic.: paro aplazado hasta el 31 de enero de 2027. Confirmar recuperación de retiros y entregas."
    },
    {
      "titulo": "Europa | Reino Unido e Irlanda",
      "bandera": "https://flagcdn.com/w40/gb.png",
      "texto": "Everstream informó el 23 dic. restricciones de devolución de vacíos secos de Maersk en Southampton y demoras de retiro reportadas de hasta ocho horas. Las escalas de algunos servicios están suspendidas; validar alternativas.",
      "sourceUrl": "https://www.everstream.ai/risk-centers/port-congestion-report-23-december-2026/"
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
      "indicador": "EE. UU. · vuelos cancelados",
      "valor": ">800",
      "tendencia": "Mañana 28 dic. · FlightAware vía AP · vuelos en general"
    },
    {
      "indicador": "EE. UU. · vuelos demorados",
      "valor": ">1,100",
      "tendencia": "Mañana 28 dic. · FlightAware vía AP · vuelos en general"
    },
    {
      "indicador": "San Francisco · demora promedio",
      "valor": "90 min",
      "tendencia": "FAA · 28 dic., 15:26 UTC · llegadas"
    },
    {
      "indicador": "Manzanillo · horario importación",
      "valor": "24 h",
      "tendencia": "28–30 dic. · esquema especial COPOMA; noche limitada"
    },
    {
      "indicador": "Panamá · cupos LoTSA asignados",
      "valor": "558",
      "tendencia": "3 ene.–3 abr. · reporte gCaptain 15 dic."
    },
    {
      "indicador": "Tijuana · espera reportada",
      "valor": "Hasta 6 h",
      "tendencia": "Reporte 24 dic. · no se verificó actualización"
    },
    {
      "indicador": "Tijuana · fila de carga",
      "valor": ">11 km",
      "tendencia": "Reporte 24 dic. · CCE/Canacar"
    },
    {
      "indicador": "Sur de California · permanencia ferroviaria",
      "valor": "10.26 días",
      "tendencia": "Noviembre · PMSA vía Green Worldwide 23 dic."
    },
    {
      "indicador": "Los Ángeles · volumen noviembre",
      "valor": "974,089 TEU",
      "tendencia": "+25% interanual · aviso del puerto 17 dic."
    },
    {
      "indicador": "Maersk · PSS Asia–norte de Europa",
      "valor": "US$2,000",
      "tendencia": "Por 40/45 pies · desde 1 ene. de 2027"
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
      "tendencia": "Vigente desde 27 dic. · aviso ACP"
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
    "Carga aérea EE. UU.: verificar confirmación de vuelos y conexiones, anticipar demoras y evaluar rutas alternativas para embarques críticos.",
    "Panamá: confirmar peso aceptado, itinerarios y disponibilidad de tránsito con naviera.",
    "México: revisar calendario de Manifestación de Valor Electrónica y documentación de enero con el agente aduanal.",
    "Perú y Brasil: verificar condiciones marítimas y ventanas administrativas de fin de año.",
    "Año Nuevo: anticipar despachos antes de las restricciones SICT y cierres de aduanas y navieras.",
    "Asia–Europa: verificar el PSS de enero con Maersk y revalidar cotizaciones integrales.",
    "Tijuana: confirmar el AVC, disponibilidad de despacho, citas y condiciones de cruce antes de movilizar unidades.",
    "Manzanillo: aprovechar el horario ampliado 28–30 dic.; verificar capacidad del turno nocturno y citas.",
    "Chile: confirmar ventanas documentales, citas y conexiones reefer con STI y DP World.",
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
    "puerto": "EE. UU. · Aeropuerto SFO",
    "tiempo": "90 min · FAA 28 dic.",
    "estado": "Demoras promedio para vuelos con destino San Francisco por viento, dato a las 15:26 UTC; confirmar por aerolínea."
  },
  {
    "puerto": "México · Manzanillo",
    "tiempo": "28–30 dic. · 24 h",
    "estado": "Importación con esquema ampliado y capacidad nocturna reducida según COPOMA; confirmar citas."
  },
  {
    "puerto": "México · Tijuana",
    "tiempo": "Hasta 6 h · reporte 24 dic.",
    "estado": "Reporte del 24 dic. de filas de más de 11 km; no hay confirmación de un tiempo actual."
  },
  {
    "puerto": "Panamá · Canal Neopanamax",
    "tiempo": "14.94 m · desde 27 dic.",
    "estado": "Límite de calado autorizado, no tiempo de demora."
  },
  {
    "puerto": "Perú · litoral",
    "tiempo": "27–28 dic. · aviso DHN",
    "estado": "Oleaje anómalo con disminución prevista; confirmar estado de puerto y terminal."
  },
  {
    "puerto": "Filipinas · Manila / Batangas / Subic Bay",
    "tiempo": "Hasta 31 dic. · aviso Hapag-Lloyd",
    "estado": "Suspensión de nuevas reservas por esa naviera; verificar alcance y alternativas."
  },
  {
    "puerto": "Chile · San Antonio (STI)",
    "tiempo": "26 dic. · programación 28–30 dic.",
    "estado": "Ventanas documentales y entrega de tarjetones programadas; verificar operación por terminal."
  },
  {
    "puerto": "Brasil · Santos",
    "tiempo": "28–30 dic. · aviso APS",
    "estado": "Equipos administrativos reducidos; suspensión de entrada y salida de cargueros prevista la noche del 31 dic. Confirmar citas."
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
    "tiempo": "2.82 días · informe 23 dic.",
    "estado": "Espera promedio citada por Everstream; congestión y presión de patios limitan capacidad."
  },
  {
    "puerto": "EE. UU. · LA / Long Beach",
    "tiempo": "10.26 días · noviembre",
    "estado": "Permanencia promedio de contenedores ferroviarios en el sur de California, informe del 23 dic.; no espera de buques."
  },
  {
    "puerto": "EE. UU. · PortMiami",
    "tiempo": "21 dic. · aviso Seaboard Marine",
    "estado": "Interrupción ferroviaria por falla mecánica y capacidad limitada fuera del puerto. Transporte por camión no afectado por esta incidencia según el operador."
  },
  {
    "puerto": "Sudáfrica · Transnet",
    "tiempo": "17 dic. · aviso Transnet",
    "estado": "Fuerza mayor levantada y terminales de contenedores operativas; permanecen tareas para eliminar rezagos."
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
    "tiempo": "7.36 días · informe 23 dic.",
    "estado": "Espera promedio según informe Everstream; congestión persistente tras la recuperación de sistemas."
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
    "tiempo": "23 dic. · informe Everstream",
    "estado": "Restricción Maersk de devoluciones de vacíos secos en Southampton; reportes de hasta ocho horas para retiro. Confirmar condiciones por terminal."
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
      <section className="bg-white"><div className="mx-auto max-w-7xl px-6 py-14 md:px-10"><p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">OPERACIÓN LOGÍSTICA · CORTE 28 DE DICIEMBRE</p><h2 className="mt-3 text-3xl font-bold text-[#003C6F]">Estado de puertos y conexiones</h2><p className="mt-3 max-w-4xl text-sm leading-6 text-gray-600">Referencias históricas y avisos operativos de diciembre, con fechas específicas según se indica. No son mediciones en vivo. Las cifras indicativas y restricciones deben validarse con terminal y naviera antes de comprometer ETA.</p><div className="mt-7 overflow-x-auto rounded-2xl border border-gray-200"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#003C6F] text-white"><tr><th className="p-4">País / puerto</th><th className="p-4">Fecha o dato</th><th className="p-4">Estado e interpretación</th></tr></thead><tbody>{retrasos.map((r,i)=><tr key={r.puerto} className={i%2===0?"bg-[#F3F5F7]":"bg-white"}><td className="p-4 font-bold text-[#003C6F]">{r.puerto}</td><td className="p-4 font-semibold">{r.tiempo}</td><td className="p-4 text-gray-600">{r.estado}</td></tr>)}</tbody></table></div></div></section>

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
            Actualización: lunes 28 de diciembre de 2026. Las restricciones pueden cambiar; las tarifas no son cotizaciones all-in.</span>
        </div>
      </footer>
    </main>
  );
}
