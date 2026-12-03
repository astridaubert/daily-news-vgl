import Image from "next/image";

// DATOS EDITABLES — CORTE 3 DICIEMBRE 2026
const brief = {
  "fecha": "jueves 3 de diciembre de 2026",
  "titulo": "Vector Global Logistics | Radar Logístico Global",
  "subtitulo": "Riesgo global medio-alto (evaluación editorial). Prioridades: huelga de remolcadores en Francia, paro general anunciado en Italia y verificación de corredores carreteros en México. Vigilar conexiones europeas, capacidad de fin de año y recargos marítimos.",
  "noticias": [
    {
      "region": "FRANCIA · TRANSPORTE MARÍTIMO",
      "modo": "ALTA · RIESGO DE DEMORAS",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/4/45/Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_3.jpg",
      "bandera": "https://flagcdn.com/w40/fr.png",
      "titular": "Francia: huelga de remolcadores en curso",
      "dato": "Reportes del 3 de diciembre confirman el inicio de la huelga el día 2. Se anticipan afectaciones hasta el 5 de diciembre, con posibilidad de extensión; no implica cierre general de todos los puertos. Fuente: https://www.hgvireland.com/french-tugboat-strike-puts-irish-hauliers-on-alert-for-ferry-delays/",
      "impacto": "Posibles cambios de escalas y demoras en maniobras de buques.",
      "accion": "Confirmar ventanas de atraque y alternativas con naviera y terminal.",
      "fotoCredito": "Archivo: AgainErick · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_3.jpg"
    },
    {
      "region": "MÉXICO · AUTOTRANSPORTE",
      "modo": "MEDIA-ALTA · TRANSPORTE TERRESTRE",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/5/50/Freight_truck_as_seen_on_highway.jpg",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "titular": "México: incidencias en corredores carreteros",
      "dato": "El último reporte consultado, del 2 de diciembre, registró incidencias en Veracruz, Guanajuato, Oaxaca y otros corredores. No se confirma que continúen activas hoy. Fuente: https://transporte.mx/accidentes-y-bloqueos-en-carreteras-en-mexico/",
      "impacto": "Posibles retrasos en conexiones industriales y portuarias.",
      "accion": "Validar condiciones de tránsito con CAPUFE y el transportista antes de cada despacho.",
      "fotoCredito": "Imagen ilustrativa: Soulful sunshine · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Freight_truck_as_seen_on_highway.jpg"
    },
    {
      "region": "ITALIA · TRANSPORTE INTERMODAL",
      "modo": "ALTA · RIESGO DE DEMORAS",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/4/45/Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_3.jpg",
      "bandera": "https://flagcdn.com/w40/it.png",
      "titular": "Italia: paro general previsto para el 4 de diciembre",
      "dato": "Kuehne+Nagel informa que la convocatoria ferroviaria, incluida carga, abarca desde las 21:00 del 3 de diciembre hasta las 21:00 del 4 (hora local). Fuente: https://mykn.kuehne-nagel.com/news/article/italy-general-strike-threatens-rail-and-port",
      "impacto": "Posibles demoras en conexiones ferroviarias, portuarias y entregas interiores.",
      "accion": "Confirmar servicios efectivos y evaluar alternativas con operadores.",
      "fotoCredito": "Archivo: AgainErick · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Shipping_container_stacks_-_Port_of_Rotterdam_-_2017_-_3.jpg"
    }
  ],
  "vigilancia": [
    {
      "titulo": "España | Las Palmas",
      "bandera": "https://flagcdn.com/w40/es.png",
      "texto": "Acuerdo del 1 dic.: paro aplazado hasta el 31 de enero de 2027. Confirmar recuperación de retiros y entregas. https://www.atlanticohoy.com/economia/acuerdo-en-el-puerto-de-las-palmas-los-transportistas-aplazan-el-paro-hasta-el-31-de-enero_1570954_102.html"
    },
    {
      "titulo": "Asia–Europa | Canal de Suez",
      "bandera": "",
      "texto": "Maersk informó el 2 dic. sobre la transición anunciada de tres servicios Gemini a Suez. No supone normalización de todas las rutas. https://www.maersk.com/news/articles/2026/12/02/europe-market-update-december"
    },
    {
      "titulo": "Europa | Reino Unido e Irlanda",
      "bandera": "https://flagcdn.com/w40/gb.png",
      "texto": "Maersk informó el 2 dic. de presión sobre conexiones interiores; validar citas y almacenamiento. https://www.maersk.com/news/articles/2026/12/02/europe-market-update-december"
    },
    {
      "titulo": "Europa | Carga aérea",
      "bandera": "https://flagcdn.com/w40/eu.png",
      "texto": "Maersk advierte capacidad ajustada para diciembre por demanda estacional y tecnológica. Reservar embarques críticos con anticipación. https://www.maersk.com/news/articles/2026/12/02/europe-market-update-december"
    },
    {
      "titulo": "Europa | Italia",
      "bandera": "https://flagcdn.com/w40/it.png",
      "texto": "Paro general previsto el 4 dic.; convocatoria ferroviaria desde la noche del 3 dic. https://mykn.kuehne-nagel.com/news/article/italy-general-strike-threatens-rail-and-port"
    },
    {
      "titulo": "Asia | China y conexiones",
      "bandera": "https://flagcdn.com/w40/cn.png",
      "texto": "Reporte del 1 dic.: condiciones invernales y presión de patios en varios puertos asiáticos. https://www.sekologistics.com/hk-en/resources/asia-supply-chain-weather-center-live-port-freight-updates/"
    },
    {
      "titulo": "India | Nhava Sheva",
      "bandera": "https://flagcdn.com/w40/in.png",
      "texto": "Persisten restricciones de capacidad terminal según informe del 1 dic. https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-01-12-2026"
    },
    {
      "titulo": "Colombia | Cartagena",
      "bandera": "https://flagcdn.com/w40/co.png",
      "texto": "Riesgo de demoras en conexiones feeder por incidencias intermodales. https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-01-12-2026"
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
      "texto": "El reporte al 1 dic. indica permanencia ferroviaria de 11 días en Los Ángeles y 12 en Long Beach. https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-01-12-2026"
    },
    {
      "titulo": "Asia–LatAm | Recargos",
      "bandera": "",
      "texto": "Revalidar los ajustes tarifarios anunciados para diciembre antes de cotizar; no asumir aplicación universal."
    },
    {
      "titulo": "Calendario | Próximos hitos",
      "bandera": "",
      "texto": "2–5 dic.: huelga de remolcadores en Francia, posible extensión. 3–4 dic.: convocatoria ferroviaria en Italia. 4 dic.: paro general italiano. 31 ene. 2027: fecha hasta la cual se aplaza el paro de Las Palmas."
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
    }
  ],
  "recomendaciones": [
    "Francia: confirmar escalas y disponibilidad de maniobras durante las acciones laborales anunciadas.",
    "Italia: confirmar disponibilidad ferroviaria y portuaria ante el paro anunciado del 3–4 dic.",
    "México: validar incidencias carreteras con el transportista y autoridades.",
    "Las Palmas: verificar recuperación de citas y retiros tras el acuerdo.",
    "Reino Unido e Irlanda: confirmar transporte interior y disponibilidad de almacenamiento.",
    "Asia–Europa: confirmar itinerario efectivo y ETA con naviera durante la transición a Suez.",
    "Carga aérea: reservar capacidad para embarques críticos de diciembre.",
    "Revalidar recargos y cotizaciones; las referencias Drewry del 26 nov. no son tarifas all-in.",
    "Fuentes: https://mykn.kuehne-nagel.com/news/article/port-operational-updates-from-01-12-2026 · https://www.maersk.com/news/articles/2026/12/02/europe-market-update-december · https://transporte.mx/accidentes-y-bloqueos-en-carreteras-en-mexico/ · https://www.atlanticohoy.com/economia/acuerdo-en-el-puerto-de-las-palmas-los-transportistas-aplazan-el-paro-hasta-el-31-de-enero_1570954_102.html · https://www.sekologistics.com/hk-en/resources/asia-supply-chain-weather-center-live-port-freight-updates/ · https://www.hgvireland.com/french-tugboat-strike-puts-irish-hauliers-on-alert-for-ferry-delays/ · https://mykn.kuehne-nagel.com/news/article/italy-general-strike-threatens-rail-and-port"
  ]
};
const retrasos = [
  {
    "puerto": "España · Las Palmas",
    "tiempo": "1 dic. · acuerdo",
    "estado": "Paro aplazado; confirmar recuperación."
  },
  {
    "puerto": "Francia · Le Havre",
    "tiempo": "2.33 días · 1 dic.",
    "estado": "Espera media de buques al 1 dic.; huelga iniciada el 2 dic."
  },
  {
    "puerto": "EE. UU. · LA/Long Beach",
    "tiempo": "11 / 12 días · 1 dic.",
    "estado": "Permanencia ferroviaria media."
  },
  {
    "puerto": "EE. UU. · Houston",
    "tiempo": "7 días · 1 dic.",
    "estado": "Permanencia ferroviaria media."
  },
  {
    "puerto": "Europa · Róterdam",
    "tiempo": "1.81 días · 1 dic.",
    "estado": "Espera media de buques."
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
    "estado": "Espera media de buques."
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
      <section className="bg-white"><div className="mx-auto max-w-7xl px-6 py-14 md:px-10"><p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">OPERACIÓN LOGÍSTICA · CORTE 3 DE DICIEMBRE</p><h2 className="mt-3 text-3xl font-bold text-[#003C6F]">Estado de puertos y conexiones</h2><p className="mt-3 max-w-4xl text-sm leading-6 text-gray-600">Datos portuarios del informe del 1 de diciembre, salvo indicación distinta. No son mediciones en vivo. Las cifras indicativas y restricciones deben validarse con terminal y naviera antes de comprometer ETA.</p><div className="mt-7 overflow-x-auto rounded-2xl border border-gray-200"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#003C6F] text-white"><tr><th className="p-4">País / puerto</th><th className="p-4">Fecha o dato</th><th className="p-4">Estado e interpretación</th></tr></thead><tbody>{retrasos.map((r,i)=><tr key={r.puerto} className={i%2===0?"bg-[#F3F5F7]":"bg-white"}><td className="p-4 font-bold text-[#003C6F]">{r.puerto}</td><td className="p-4 font-semibold">{r.tiempo}</td><td className="p-4 text-gray-600">{r.estado}</td></tr>)}</tbody></table></div></div></section>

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
            Actualización: jueves 3 de diciembre de 2026. Fuentes: Transporte.mx, ASEMTRA (vía Atlántico Hoy), Kuehne+Nagel, Maersk, SEKO, HGV Ireland y Drewry. Las restricciones pueden cambiar; las tarifas no son cotizaciones all-in.</span>
        </div>
      </footer>
    </main>
  );
}
