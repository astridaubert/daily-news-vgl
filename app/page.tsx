import Image from "next/image";

// DATOS EDITABLES — CORTE 30 NOVIEMBRE 2026
const brief = {
  "fecha": "lunes 30 de noviembre de 2026",
  "titulo": "Vector Global Logistics | Radar Logístico Global",
  "subtitulo": "Riesgo global medio-alto. Prioridades: riesgo de restricciones fronterizas entre Chile y Argentina por condiciones meteorológicas, incidencias carreteras en México e interrupción del transporte de contenedores en Las Palmas. Monitorear también la disponibilidad de equipos en Nueva York y Nueva Jersey y los recargos de diciembre.",
  "noticias": [
    {
      "region": "CHILE · TRANSPORTE TERRESTRE INTERNACIONAL",
      "modo": "MEDIA-ALTA · CONECTIVIDAD FRONTERIZA",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/5/50/Freight_truck_as_seen_on_highway.jpg",
      "bandera": "https://flagcdn.com/w40/cl.png",
      "titular": "Chile–Argentina: riesgo de cierres fronterizos por condiciones meteorológicas",
      "dato": "El aviso logístico del 30 de noviembre advierte sobre posibles cierres recurrentes de pasos fronterizos entre Chile y Argentina debido a condiciones meteorológicas adversas. La continuidad del transporte terrestre transandino depende de las condiciones de cada cruce. No se ha confirmado un cierre generalizado ni de un paso específico al momento de esta actualización.",
      "impacto": "Posibles demoras en el transporte internacional de mercancías, reprogramación de entregas y mayores tiempos de espera en frontera.",
      "accion": "Confirmar el estado oficial del paso fronterizo con las autoridades y el transportista antes de cada despacho; contemplar flexibilidad en los tiempos de tránsito.",
      "fotoCredito": "Imagen ilustrativa: Soulful sunshine · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Freight_truck_as_seen_on_highway.jpg"
    },
    {
      "region": "MÉXICO · AUTOTRANSPORTE",
      "modo": "MEDIA-ALTA · TRANSPORTE TERRESTRE",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/5/50/Freight_truck_as_seen_on_highway.jpg",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "titular": "México: cierres y reducciones de carriles en corredores de carga",
      "dato": "Reportes matutinos del 30 nov.: Las Choapas–Ocozocoautla (km 112), cierre en ambos sentidos por accidente; Libramiento Amecameca–Nepantla (km 49), reducción de carriles en ambos sentidos; México–Puebla (km 59, hacia CDMX) e Isla–Acayucan (km 137, hacia Acayucan), cierres parciales. En Agua Dulce–Cárdenas se reportó presencia de manifestantes en la caseta Sánchez Magallanes, sin cierre confirmado. Neblina en Cuernavaca–Acapulco y La Rumorosa–Tecate. Las condiciones pueden cambiar durante la jornada.",
      "impacto": "Posibles demoras en los corredores industriales del centro y sureste, así como en conexiones fronterizas y portuarias.",
      "accion": "Revalidar el estado de cada corredor con CAPUFE y el transportista antes del despacho; ajustar ventanas de entrega.",
      "fotoCredito": "Imagen ilustrativa: Soulful sunshine · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Freight_truck_as_seen_on_highway.jpg"
    },
    {
      "region": "ESPAÑA · TRANSPORTE PORTUARIO",
      "modo": "ALTA · PARO DE AUTOTRANSPORTE",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/4/45/Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_3.jpg",
      "bandera": "https://flagcdn.com/w40/es.png",
      "titular": "Las Palmas: inicia paro indefinido del transporte de contenedores",
      "dato": "ASEMTRA informó adhesión generalizada al paro iniciado el 30 nov. en las terminales del Puerto de La Luz. Durante la mañana los transportistas limitaron su actividad a movimientos de contenedores vacíos para retorno. No equivale al cierre total del puerto ni de todos los puertos canarios. Se prevé una asamblea para evaluar las negociaciones.",
      "impacto": "Riesgo de acumulación de contenedores, retrasos en retiros y entregas y cargos por almacenaje.",
      "accion": "Confirmar disponibilidad de transporte local, condiciones de retiro y días libres con terminal y naviera.",
      "fotoCredito": "Archivo: AgainErick · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_3.jpg"
    }
  ],
  "vigilancia": [
    {
      "titulo": "EE. UU. | Nueva York y Nueva Jersey",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "La actualización operativa del 30 nov. señala escasez de contenedores vacíos en Nueva York y Nueva Jersey. En Oakland se informa una ligera mejora en condiciones de reserva; persisten riesgos de cambios de itinerario y capacidad en servicios de largo recorrido. Posibles demoras en asignación de equipo, carga y salida de exportaciones. Solicitar confirmación de equipo y reservar citas de retiro y carga con anticipación. https://kbl.kukla-spedition.com/news/information-update-2026"
    },
    {
      "titulo": "España | Las Palmas",
      "bandera": "https://flagcdn.com/w40/es.png",
      "texto": "Paro iniciado el 30 nov.; ASEMTRA informa adhesión generalizada y movimientos limitados a vacíos durante la mañana. https://www.atlanticohoy.com/economia/seguimiento-absoluto-en-la-primera-jornada-del-paro-del-transporte-de-mercancias-en-el-puerto-de-las-palmas_1570861_102.html"
    },
    {
      "titulo": "Europa | Reino Unido e Irlanda",
      "bandera": "https://flagcdn.com/w40/gb.png",
      "texto": "Aviso del 26 nov.: dificultades para devolver vacíos y conseguir citas de retiro en Reino Unido. Confirmar evolución. https://kbl.kukla-spedition.com/news/information-update-2026"
    },
    {
      "titulo": "Asia–Europa | Recargos de temporada",
      "bandera": "",
      "texto": "Drewry informa anuncios de PSS de US$1,000–1,500/FEU desde el 1 dic. en rutas Asia–Europa. Confirmar condiciones por naviera. https://www.drewry.co.uk/supply-chain-advisors/world-container-index-weekly-update"
    },
    {
      "titulo": "Brasil | Rio Grande do Norte",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "La suspensión temporal fue reportada el 25 nov.; no se ha verificado el resultado de la audiencia prevista el 26. Confirmar con operador local."
    },
    {
      "titulo": "Colombia | Recuperación tras protestas",
      "bandera": "https://flagcdn.com/w40/co.png",
      "texto": "Movilizaciones del 17 al 22 nov.; verificar entregas pendientes. No se confirmó participación de trabajadores portuarios. https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-24-11-2026"
    },
    {
      "titulo": "Europa | Bélgica, conexiones interiores",
      "bandera": "https://flagcdn.com/w40/be.png",
      "texto": "Sin interrupción portuaria importante reportada en el informe del 24 nov.; verificar conexiones interiores y aduanas. https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-24-11-2026"
    },
    {
      "titulo": "EE. UU. | LA/Long Beach, acuerdo preliminar",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "PMA e ILWU Local 26 alcanzaron acuerdo preliminar el 21 nov., evitando el paro inmediato. Ratificación sindical pendiente; no divulgar huelga activa. https://www.pmanet.org/press_releases/"
    },
    {
      "titulo": "EE. UU. | Intermodal de Costa Oeste",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "Reporte del 24 nov.: permanencia ferroviaria media de 10 días en Los Ángeles y 11 en Long Beach. https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-24-11-2026"
    },
    {
      "titulo": "México | Lázaro Cárdenas y CPKC",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "No se dispone de actualización independiente de demoras ferroviarias; confirmar ETA con naviera, ferrocarril y terminal."
    },
    {
      "titulo": "México | Carreteras y puertos",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Incidencias del 30 nov. en Las Choapas–Ocozocoautla, México–Puebla, Isla–Acayucan y Amecameca–Nepantla. Validar vigencia. https://www.nmas.com.mx/movilidad/bloqueos-carreteras-hoy-30-de-noviembre-2026-reporte-en-vivo-cierres-accidentes-capufe-gn/ · https://www.adn40.mx/mexico/2026-11-30/lunes-de-bloqueos-carreteras-con-manifestantes-y-fuertes-accidentes/"
    },
    {
      "titulo": "Europa | Francia, España e Italia",
      "bandera": "https://flagcdn.com/w40/eu.png",
      "texto": "30 nov.: congestión ferroviaria en Italia y retrasos marítimos por mal tiempo en el golfo de Vizcaya, con impacto en España y Portugal. https://kbl.kukla-spedition.com/news/information-update-2026"
    },
    {
      "titulo": "Asia | Suez y conexiones",
      "bandera": "https://flagcdn.com/w40/cn.png",
      "texto": "Drewry informa el 26 nov. que 60 buques transitaron el canal la semana pasada. El retorno parcial no implica normalización general. https://www.drewry.co.uk/supply-chain-advisors/world-container-index-weekly-update"
    },
    {
      "titulo": "Asia | Carga aérea",
      "bandera": "https://flagcdn.com/w40/cn.png",
      "texto": "Maersk identifica presión estacional del 27 al 30 nov. por Black Friday y Cyber Monday; confirmar capacidad y tarifas. https://www.maersk.com/news/articles/2026/11/06/maersk-asia-pacific-market-update-november"
    },
    {
      "titulo": "India | Akvan y puertos orientales",
      "bandera": "https://flagcdn.com/w40/in.png",
      "texto": "Sin confirmación independiente de cierre vigente en la costa oriental; Nhava Sheva registra presión por exportaciones según reporte del 24 nov. https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-24-11-2026"
    },
    {
      "titulo": "Brasil | GRI Asia–Latinoamérica desde 1 dic.",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "Hapag-Lloyd y CMA CGM anunciaron un GRI de US$1,000 por contenedor efectivo desde el 1 dic. para rutas elegibles Asia–Latinoamérica, incluido México. Confirmar alcance, fecha de carga, equipo y tarifa final. https://www.cma-cgm.com/news/5705/rate-announcement-from-asia-to-latin-america?cat=prices-surcharges"
    },
    {
      "titulo": "Brasil | Santos",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "Operación de terminales estable según informe del 24 nov.; espera media de buques de 1.11 días. https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-24-11-2026"
    },
    {
      "titulo": "Tarifas | Drewry 26 nov.",
      "bandera": "",
      "texto": "WCI US$4,032/FEU (−3% semanal). Shanghai–LA US$6,437 (−8%); Nueva York US$7,615 (−7%); Róterdam US$3,485 (estable según Drewry); Génova US$4,802 (+8%). https://www.drewry.co.uk/supply-chain-advisors/world-container-index-weekly-update"
    },
    {
      "titulo": "Capacidad | Cancelaciones anunciadas",
      "bandera": "",
      "texto": "Drewry reporta 7 cancelaciones anunciadas para la próxima semana en el transpacífico y 7 en Asia–Europa/Mediterráneo. Son itinerarios anunciados, no cancelaciones ejecutadas. https://www.drewry.co.uk/supply-chain-advisors/world-container-index-weekly-update"
    },
    {
      "titulo": "Calendario | Próximos hitos",
      "bandera": "",
      "texto": "30 nov.: inicio del paro en Las Palmas y Cyber Monday; 1 dic.: ajustes tarifarios anunciados en rutas elegibles."
    },
    {
      "titulo": "EE. UU. | Mercado terrestre",
      "bandera": "https://flagcdn.com/w40/us.png",
      "texto": "El reporte del 24 nov. indica tarifa spot dry van de US$2.29/milla sin combustible, semana al 20 nov., +US$0.06 semanal. Referencia de mercado, no cotización. https://www.forwardernews.com/brief/2026-11-23"
    },
    {
      "titulo": "Chile | San Antonio",
      "bandera": "https://flagcdn.com/w40/cl.png",
      "texto": "El informe del 17 nov. indica que la huelga terminó el 6 nov.; verificar recuperación de citas y equipos. https://www.rslog.com/newsroom/rs-news-2026-11-17/"
    },
    {
      "titulo": "Oceanía | Australia y Nueva Zelanda",
      "bandera": "https://flagcdn.com/w40/au.png",
      "texto": "Aviso 30 nov.: congestión y disponibilidad limitada de espacios. https://kbl.kukla-spedition.com/news/information-update-2026"
    }
  ],
  "metricas": [
    {
      "indicador": "Shanghai–Los Ángeles",
      "valor": "US$6,437",
      "tendencia": "por FEU · −8% semanal · Drewry 26 nov."
    },
    {
      "indicador": "Shanghai–Nueva York",
      "valor": "US$7,615",
      "tendencia": "por FEU · −7% semanal · Drewry 26 nov."
    },
    {
      "indicador": "Shanghai–Róterdam",
      "valor": "US$3,485",
      "tendencia": "por FEU · estable según Drewry · Drewry 26 nov."
    },
    {
      "indicador": "Shanghai–Génova",
      "valor": "US$4,802",
      "tendencia": "por FEU · +8% semanal · Drewry 26 nov."
    },
    {
      "indicador": "Drewry WCI global",
      "valor": "US$4,032",
      "tendencia": "por FEU · −3% semanal · Drewry 26 nov."
    },
    {
      "indicador": "Blank sailings · semana del 30 nov.",
      "valor": "14",
      "tendencia": "7 transpacífico + 7 Asia–Europa/Med · Drewry 26 nov."
    },
    {
      "indicador": "Asia–LatAm · GRI anunciado",
      "valor": "+US$1,000",
      "tendencia": "por contenedor elegible · desde 1 dic."
    },
    {
      "indicador": "LA/LB · situación sindical",
      "valor": "Acuerdo",
      "tendencia": "21 nov. · pendiente de ratificación"
    },
    {
      "indicador": "EE. UU. · Dry van spot",
      "valor": "US$2.29/milla",
      "tendencia": "Sin combustible · semana al 20 nov. · +US$0.06"
    }
  ],
  "recomendaciones": [
    "Chile–Argentina: validar condiciones meteorológicas y estado oficial del paso fronterizo antes de despachar carga internacional.",
    "Las Palmas: confirmar alternativas de transporte terrestre, días libres y condiciones de entrega; Reino Unido: validar citas y devolución de vacíos.",
    "México: confirmar restricciones carreteras vigentes y coordinar contingencias con transportistas.",
    "Brasil: confirmar resultado de la audiencia del 26 y disponibilidad de unidades; no asumir reanudación de huelga.",
    "EE. UU.: confirmar asignación de contenedores vacíos y citas en Nueva York y Nueva Jersey.",
    "India: tras Akvan, validar la continuidad de las operaciones en la costa oriental a nivel de puerto y transportista sin extrapolar cierres a todo el país.",
    "Asia–Latinoamérica: Hapag-Lloyd y CMA CGM anunciaron GRI de US$1,000 desde 1 dic. (incluye México y Brasil según rutas). Revalidar vigencia, equipos y cotización final.",
    "Mercado: utilizar los indicadores Drewry del 26 nov. como referencia, no como cotizaciones all-in; revalidar recargos de diciembre.",
    "Chile–Argentina: confirmar estado de pasos fronterizos; Italia: verificar conexiones ferroviarias.",
    "Fuentes recientes: https://www.nmas.com.mx/movilidad/bloqueos-carreteras-hoy-30-de-noviembre-2026-reporte-en-vivo-cierres-accidentes-capufe-gn/ · https://www.adn40.mx/mexico/2026-11-30/lunes-de-bloqueos-carreteras-con-manifestantes-y-fuertes-accidentes/ · https://www.atlanticohoy.com/economia/seguimiento-absoluto-en-la-primera-jornada-del-paro-del-transporte-de-mercancias-en-el-puerto-de-las-palmas_1570861_102.html · https://kbl.kukla-spedition.com/news/information-update-2026"
  ]
};
const retrasos = [
  {
    "puerto": "España · Las Palmas",
    "tiempo": "30 nov. · paro iniciado",
    "estado": "Transporte terrestre de contenedores restringido; no implica cierre total del puerto."
  },
  {
    "puerto": "México · Manzanillo",
    "tiempo": "1.89 días · 24 nov.",
    "estado": "Espera media de buques de siete días; no medición en vivo."
  },
  {
    "puerto": "México · Lázaro Cárdenas",
    "tiempo": "Revalidar ferrocarril",
    "estado": "Sin verificación independiente de demoras vigentes; confirmar servicio y salida con operador."
  },
  {
    "puerto": "EE. UU. · LA/Long Beach",
    "tiempo": "10 / 11 días · 24 nov.",
    "estado": "Dato histórico de permanencia ferroviaria; solicitar actualización al operador."
  },
  {
    "puerto": "Europa · Róterdam",
    "tiempo": "1.27 días · 24 nov.",
    "estado": "Espera media de buques; retrasos en conexiones interiores."
  },
  {
    "puerto": "Europa · Hamburgo/Bremerhaven",
    "tiempo": "Capacidad ajustada",
    "estado": "Seguimiento a patio, ventanas de atraque y conexión intermodal; confirmar con operador."
  },
  {
    "puerto": "Europa · Bélgica",
    "tiempo": "23–26 nov.",
    "estado": "Afectación interior el 23; Amberes-Brujas sin interrupción reportada. Verificar acciones ferroviarias anunciadas."
  },
  {
    "puerto": "Brasil · Rio Grande do Norte",
    "tiempo": "26 nov. · conciliación",
    "estado": "Sin resultado verificado de la audiencia prevista el 26 nov.; confirmar operación."
  },
  {
    "puerto": "India · Odisha / Paradip",
    "tiempo": "Post-Akvan",
    "estado": "Confirmar operatividad tras temporal; no se ha validado un cierre general."
  },
  {
    "puerto": "Asia · Busan / Yantian",
    "tiempo": "Monitoreo",
    "estado": "Verificar disponibilidad y conexiones específicas; no extrapolar reportes anteriores a hoy."
  },
  {
    "puerto": "India · Nhava Sheva",
    "tiempo": "3.14 días · 24 nov.",
    "estado": "Espera media de buques; presión por exportación."
  },
  {
    "puerto": "Europa · Reino Unido e Irlanda",
    "tiempo": "Aviso 24 nov.",
    "estado": "Acumulación de carga y restricciones interiores; recuperación gradual."
  },
  {
    "puerto": "EE. UU. · Nueva York / Nueva Jersey",
    "tiempo": "30 nov. · equipo limitado",
    "estado": "Escasez de vacíos; confirmar citas y disponibilidad."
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
      <section className="bg-white"><div className="mx-auto max-w-7xl px-6 py-14 md:px-10"><p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">OPERACIÓN LOGÍSTICA · CORTE 30 DE NOVIEMBRE</p><h2 className="mt-3 text-3xl font-bold text-[#003C6F]">Estado de puertos y conexiones</h2><p className="mt-3 max-w-4xl text-sm leading-6 text-gray-600">No se dispone de tiempos en vivo comparables en todos los puertos. Las cifras indicativas y restricciones deben validarse con terminal y naviera antes de comprometer ETA.</p><div className="mt-7 overflow-x-auto rounded-2xl border border-gray-200"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#003C6F] text-white"><tr><th className="p-4">País / puerto</th><th className="p-4">Fecha o dato</th><th className="p-4">Estado e interpretación</th></tr></thead><tbody>{retrasos.map((r,i)=><tr key={r.puerto} className={i%2===0?"bg-[#F3F5F7]":"bg-white"}><td className="p-4 font-bold text-[#003C6F]">{r.puerto}</td><td className="p-4 font-semibold">{r.tiempo}</td><td className="p-4 text-gray-600">{r.estado}</td></tr>)}</tbody></table></div></div></section>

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
            Actualización: lunes 30 de noviembre de 2026. Fuentes: CAPUFE (vía prensa), ASEMTRA (vía Atlántico Hoy), Kukla, Maersk y Drewry. Las restricciones pueden cambiar; las tarifas no son cotizaciones all-in.</span>
        </div>
      </footer>
    </main>
  );
}
