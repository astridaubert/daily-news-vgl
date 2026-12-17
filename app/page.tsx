import Image from "next/image";

// DATOS EDITABLES — CORTE 17 DICIEMBRE 2026
const brief = {
  "fecha": "jueves 17 de diciembre de 2026",
  "titulo": "Vector Global Logistics | Radar Logístico Global",
  "subtitulo": "Prioridades: presión en la red marítima del norte de Europa, normalización de remolcadores franceses y conexiones ferroviarias en la costa oeste de EE. UU. Atención a restricciones de carga especializada en México y cancelaciones de salidas de fin de año.",
  "noticias": [
    {
      "region": "EUROPA · REINO UNIDO",
      "modo": "ALTA · RESTRICCIÓN OPERATIVA",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/4/45/Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_3.jpg",
      "bandera": "https://flagcdn.com/w40/gb.png",
      "titular": "Reino Unido: restricciones para devolver contenedores vacíos",
      "dato": "Maersk informó el 14 de diciembre que London Gateway, Tilbury y Southampton no aceptaban contenedores secos vacíos y que Felixstowe tenía capacidad muy limitada para determinados equipos. El aviso corresponde a la operación de esta naviera; confirmar condiciones vigentes.",
      "impacto": "Riesgo de retrasos en devolución de equipos, costos adicionales y ajustes de transporte terrestre.",
      "accion": "Confirmar depósito autorizado, disponibilidad y días libres antes de devolver el contenedor.",
      "fotoCredito": "Imagen ilustrativa de carga y comercio marítimo · AgainErick · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_3.jpg"
    },
    {
      "region": "EUROPA · FRANCIA",
      "modo": "MEDIA · SEGUIMIENTO OPERATIVO",
      "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/V.B._Gascogne%2C_Le_Havre.jpg/1280px-V.B._Gascogne%2C_Le_Havre.jpg",
      "bandera": "https://flagcdn.com/w40/fr.png",
      "titular": "Francia: remolcadores operan con normalidad",
      "dato": "FleetIntel informó el 16 de diciembre que el paro no se reanudó el día 15 y que los remolcadores trabajaban normalmente. El preaviso sindical sigue vigente, sin convocatoria activa al corte del reporte. Fuente: FleetIntel, 16 dic.",
      "impacto": "Menor riesgo inmediato de demoras de atraque, aunque persiste la posibilidad de nuevas acciones.",
      "accion": "Confirmar maniobras y escalas con naviera y terminal.",
      "fotoCredito": "Archivo Le Havre, 2019 · Philippe Alès · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:V.B._Gascogne,_Le_Havre.jpg"
    },
    {
      "region": "EE. UU. · COSTA OESTE",
      "modo": "ALTA · CONGESTIÓN FERROVIARIA",
      "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/CMA_CGM_Jean_Mermoz_underway_on_Southampton_Water%2C_5_May_2026.jpg/1280px-CMA_CGM_Jean_Mermoz_underway_on_Southampton_Water%2C_5_May_2026.jpg",
      "bandera": "https://flagcdn.com/w40/us.png",
      "titular": "Costa Oeste: presión en conexiones ferroviarias",
      "dato": "El informe China–U.S. Freight Market Update del 15 de diciembre señala que cerca de tres de cada diez contenedores que esperaban tren en terminal el 11 de diciembre llevaban nueve días o más. Long Beach registró 897,859 TEU en noviembre, según el mismo informe.",
      "impacto": "Riesgo de mayores tiempos de conexión interior y costos de almacenamiento.",
      "accion": "Revalidar itinerarios ferroviarios, citas de retiro y días libres.",
      "fotoCredito": "Imagen ilustrativa: BrayLockBoy · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:CMA_CGM_Jean_Mermoz_underway_on_Southampton_Water,_5_May_2026.jpg"
    }
  ],
  "vigilancia": [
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
      "titulo": "Asia–Sudamérica | Servicios marítimos",
      "bandera": "",
      "texto": "Maersk informó el 8 de diciembre sobre la última salida prevista desde Shanghai bajo el esquema conjunto anterior y presión operativa temporal en el sur de Brasil. Confirmar la ejecución de los nuevos itinerarios."
    },
    {
      "titulo": "Global | Riesgo climático",
      "bandera": "",
      "texto": "El ITF publicó el 10 dic. una alerta sobre posibles efectos de un El Niño muy fuerte en redes marítimas, aéreas y terrestres. Es una advertencia de riesgo, no una confirmación de cierres."
    },
    {
      "titulo": "México | Carga sobredimensionada",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Calendario SICT vigente del 11 dic. al 6 ene.; próximo día sin circulación para transporte especializado sujeto al aviso: 18 dic. Consultar horarios, permisos y excepciones oficiales."
    },
    {
      "titulo": "Perú | Feriados nacionales",
      "bandera": "https://flagcdn.com/w40/pe.png",
      "texto": "Concluyeron los feriados del 8 y 9 de diciembre. Confirmar normalización de citas y atención con cada operador."
    },
    {
      "titulo": "Sudáfrica | Recuperación de terminales",
      "bandera": "https://flagcdn.com/w40/za.png",
      "texto": "El 10 de diciembre se informó una recuperación de aproximadamente 85% de capacidad en Transnet. En Ciudad del Cabo se reportaron esperas de hasta tres días para transportistas el 11; el operador fijó el 14 como objetivo de recuperación de sistemas, aún sin confirmación de cumplimiento. No se ha verificado una actualización posterior."
    },
    {
      "titulo": "México | Incidencias carreteras",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "El 16 dic. se reportó el levantamiento de bloqueos de transportistas en Veracruz–Cardel. N+ mantiene seguimiento de incidencias carreteras el 17 dic.; confirmar condiciones actuales con CAPUFE y Guardia Nacional."
    },
    {
      "titulo": "India | Niebla y conexiones con Delhi",
      "bandera": "https://flagcdn.com/w40/in.png",
      "texto": "El IMD mantiene alerta por niebla densa para Haryana, Chandigarh y Delhi el 7 dic. Confirmar recolecciones y vuelos; no se confirma cierre general del aeropuerto."
    },
    {
      "titulo": "Europa | Patios portuarios",
      "bandera": "https://flagcdn.com/w40/eu.png",
      "texto": "Hapag-Lloyd, semana 50: ocupación de patios de 85–90% en PSA 913 (Amberes) y 80–85% en RWG (Róterdam). Revisar citas y tiempos libres."
    },
    {
      "titulo": "Mercado marítimo | Tarifas y capacidad",
      "bandera": "",
      "texto": "Drewry: WCI de US$4,358 por FEU al 10 dic. (+1%); el tracker del 11 dic. prevé 48 cancelaciones de 737 salidas entre el 14 dic. y el 17 ene. No se ha verificado una lectura WCI posterior."
    },
    {
      "titulo": "España | Las Palmas",
      "bandera": "https://flagcdn.com/w40/es.png",
      "texto": "Acuerdo del 1 dic.: paro aplazado hasta el 31 de enero de 2027. Confirmar recuperación de retiros y entregas."
    },
    {
      "titulo": "Asia–Europa | Canal de Suez",
      "bandera": "",
      "texto": "La transición gradual de servicios Gemini AE1, AE2 y AE3 a Suez continúa prevista entre diciembre y enero. Confirmar itinerario de cada buque; no implica normalización de todas las rutas."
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
      "titulo": "Europa | Italia",
      "bandera": "https://flagcdn.com/w40/it.png",
      "texto": "Informe del 11 dic. señala congestión ferroviaria con retrasos y cancelaciones puntuales. Nuevas acciones laborales anunciadas para el 18 dic.; verificar disponibilidad."
    },
    {
      "titulo": "Asia | China y conexiones",
      "bandera": "https://flagcdn.com/w40/cn.png",
      "texto": "Reporte del 1 dic.: condiciones invernales y presión de patios en varios puertos asiáticos."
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
    },
    {
      "titulo": "Chile | Cruces internacionales",
      "bandera": "https://flagcdn.com/w40/cl.png",
      "texto": "Sin confirmación nueva de cierres generalizados; verificar estado oficial de cada paso antes de despachar."
    },
    {
      "titulo": "Perú | Puertos",
      "bandera": "https://flagcdn.com/w40/pe.png",
      "texto": "Sin dato nuevo verificado de interrupciones generalizadas; confirmar disponibilidad y citas con operador."
    },
    {
      "titulo": "Brasil | Santos",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "Sin medición nueva verificada en esta edición; confirmar condiciones con terminal."
    },
    {
      "titulo": "EE. UU. | Costa Oeste",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "El informe China–U.S. Freight Market Update del 15 de diciembre señala que cerca de tres de cada diez contenedores que esperaban tren en terminal el 11 de diciembre llevaban nueve días o más. Long Beach registró 897,859 TEU en noviembre, según el mismo informe."
    },
    {
      "titulo": "Asia–LatAm | Recargos",
      "bandera": "",
      "texto": "Revalidar los ajustes tarifarios anunciados para diciembre antes de cotizar; no asumir aplicación universal."
    },
    {
      "titulo": "Calendario | Próximos hitos",
      "bandera": "",
      "texto": "18 dic.: restricciones SICT para carga especializada y acciones laborales anunciadas en Italia. 21 dic.: reunión prevista en Guanajuato. 25 dic. y 1 ene.: cierre de oficina Maersk CDMX. 27 dic.: reducción prevista de calado Neopanamax."
    }
  ],
  "metricas": [
    {
      "indicador": "Shanghai–Los Ángeles",
      "valor": "US$6,523",
      "tendencia": "por FEU · −3% semanal · Drewry 10 dic."
    },
    {
      "indicador": "Shanghai–Nueva York",
      "valor": "US$7,386",
      "tendencia": "por FEU · estable · Drewry 10 dic."
    },
    {
      "indicador": "Shanghai–Róterdam",
      "valor": "US$4,244",
      "tendencia": "por FEU · +6% semanal · Drewry 10 dic."
    },
    {
      "indicador": "Shanghai–Génova",
      "valor": "US$5,793",
      "tendencia": "por FEU · +4% semanal · Drewry 10 dic."
    },
    {
      "indicador": "Drewry WCI global",
      "valor": "US$4,358",
      "tendencia": "por FEU · +1% semanal · Drewry 10 dic."
    },
    {
      "indicador": "Drewry · Intra-Asia",
      "valor": "US$1,525",
      "tendencia": "por FEU · +1% semanal · 10 dic."
    },
    {
      "indicador": "LA / Long Beach · ferrocarril",
      "valor": "11 / 12 días",
      "tendencia": "Permanencia media · informe 1 dic."
    },
    {
      "indicador": "India · Nhava Sheva",
      "valor": "2.56 días",
      "tendencia": "Espera media de buques · informe 1 dic."
    },
    {
      "indicador": "Sudáfrica · Durban",
      "valor": "8 días",
      "tendencia": "Espera media de buques · informe 1 dic."
    },
    {
      "indicador": "Transnet · capacidad operativa",
      "valor": "≈85%",
      "tendencia": "Reporte gubernamental 10 dic."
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
      "indicador": "LA / Long Beach · espera ferroviaria",
      "valor": "≈30%",
      "tendencia": "9 días o más · dato 11 dic., informe 15 dic."
    },
    {
      "indicador": "Drewry · salidas canceladas",
      "valor": "48 / 737",
      "tendencia": "Previsión 11 dic. · 14 dic.–17 ene."
    },
    {
      "indicador": "Savannah · volumen noviembre",
      "valor": "503,499 TEU",
      "tendencia": "+13.6% interanual · reporte 17 dic."
    }
  ],
  "recomendaciones": [
    "Reino Unido: confirmar depósitos autorizados y devolución de vacíos con Maersk.",
    "Francia: confirmar continuidad de maniobras; el paro no se reanudó según reporte del 16 dic.",
    "EE. UU.: revalidar conexión ferroviaria y días libres.",
    "México: verificar incidencias vigentes y restricciones SICT del 18 dic. antes de despachar.",
    "Brasil: verificar capacidad y plazos tras reapertura de GRU.",
    "Sudáfrica: comprobar recuperación de sistemas y citas en Ciudad del Cabo.",
    "México: programar carga especializada conforme al calendario SICT y verificar rutas.",
    "Fin de año: confirmar cierres, horarios de aduanas y citas antes de los festivos.",
    "Asia–Europa: revalidar tarifas y espacio ante el incremento de precios del 10 dic.",
    "EE. UU.: confirmar citas y capacidad terrestre en Los Ángeles y Long Beach.",
    "Róterdam: comprobar recuperación de accesos y terminales antes de comprometer entregas.",
    "México: revisar operaciones IMMEX V5 con asesores fiscales; no extrapolar el fallo a todas las exportaciones.",
    "Panamá: verificar restricciones de peso y calado para tránsitos desde el 27 dic.",
    "Manila: confirmar devolución de vacíos y citas de retiro.",
    "Asia–Sudamérica: revalidar itinerarios y reservas ante la transición de servicios.",
    "India: confirmar visibilidad, recolección y vuelo antes de comprometer entregas.",
    "Italia: validar disponibilidad de autotransporte por el paro anunciado del 7 dic. y nuevas acciones del 18 dic.",
    "México: validar incidencias carreteras con el transportista y autoridades.",
    "Las Palmas: verificar recuperación de citas y retiros tras el acuerdo.",
    "Reino Unido e Irlanda: confirmar transporte interior y disponibilidad de almacenamiento.",
    "Asia–Europa: confirmar itinerario efectivo y ETA con naviera durante la transición a Suez.",
    "Carga aérea: reservar capacidad para embarques críticos de diciembre.",
    "Revalidar recargos y cotizaciones; las referencias Drewry del 10 dic. no son tarifas all-in."
  ]
};
const retrasos = [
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
    "puerto": "EE. UU. · LA/Long Beach",
    "tiempo": "11 / 12 días · 1 dic.",
    "estado": "Permanencia histórica al 1 dic.; cerca de 30% de contenedores en espera ferroviaria llevaba nueve días o más al 11 dic., según informe del 15."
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
    "puerto": "China · Shanghai",
    "tiempo": "2.17 días · 1 dic.",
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
    "puerto": "México · Manzanillo / Lázaro Cárdenas",
    "tiempo": "Revalidar",
    "estado": "Sin dato nuevo verificado en esta edición."
  },
  {
    "puerto": "Bélgica · Amberes PSA 913",
    "tiempo": "85–90% · semana 50",
    "estado": "Ocupación de patio, no tiempo de espera."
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TABLA DE RETRASOS PORTUARIOS */}
      <section className="bg-white"><div className="mx-auto max-w-7xl px-6 py-14 md:px-10"><p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">OPERACIÓN LOGÍSTICA · CORTE 15 DE DICIEMBRE</p><h2 className="mt-3 text-3xl font-bold text-[#003C6F]">Estado de puertos y conexiones</h2><p className="mt-3 max-w-4xl text-sm leading-6 text-gray-600">Referencias históricas del 1 de diciembre y novedades del 6–15 de diciembre o semana 50, según se indica. No son mediciones en vivo. Las cifras indicativas y restricciones deben validarse con terminal y naviera antes de comprometer ETA.</p><div className="mt-7 overflow-x-auto rounded-2xl border border-gray-200"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#003C6F] text-white"><tr><th className="p-4">País / puerto</th><th className="p-4">Fecha o dato</th><th className="p-4">Estado e interpretación</th></tr></thead><tbody>{retrasos.map((r,i)=><tr key={r.puerto} className={i%2===0?"bg-[#F3F5F7]":"bg-white"}><td className="p-4 font-bold text-[#003C6F]">{r.puerto}</td><td className="p-4 font-semibold">{r.tiempo}</td><td className="p-4 text-gray-600">{r.estado}</td></tr>)}</tbody></table></div></div></section>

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
            Actualización: martes 15 de diciembre de 2026. Las restricciones pueden cambiar; las tarifas no son cotizaciones all-in.</span>
        </div>
      </footer>
    </main>
  );
}
