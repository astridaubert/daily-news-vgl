import Image from "next/image";

// DATOS EDITABLES — CORTE 28 DICIEMBRE 2026
// CRITERIO EDITORIAL DE VECTOR: seleccionar solo alertas verificables con impacto operativo relevante (tiempo, costo, capacidad, cierres o restricciones), vigentes o anunciadas para fechas próximas. Priorizar tres titulares; resumir el resto por país/ruta, omitir países sin afectación y retirar alertas resueltas, antiguas no revalidadas y duplicados. Limitar seguimiento, métricas y recomendaciones a lo indispensable; fechar cada dato y enlazar su fuente.
const brief = {
  "fecha": "lunes 28 de diciembre de 2026",
  "titulo": "Vector Global Logistics | Radar Logístico Global",
  "subtitulo": "Alerta principal: interrupciones aéreas en Estados Unidos. En México, Manzanillo amplía horarios de importación antes de Año Nuevo; Panamá aplica un nuevo límite de calado. El radar incluye únicamente alertas relevantes para tiempos, costos o capacidad logística.",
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
      "titulo": "México | Manzanillo · cierre de Año Nuevo",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "31 dic.: ruta fiscal hasta las 13:00; suspensión de servicios hasta las 00:00 del 2 ene. Anticipar despachos y confirmar citas.",
      "sourceUrl": "https://www.copoma.com.mx/comunicados/aviso-horarios-aduana-manzanillo-fin-de-ano"
    },
    {
      "titulo": "México | Carga especializada",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Equipos especiales con permiso SICT: sin circulación el 31 dic. y el 1, 3 y 6 ene.; el resto de días aplica el horario oficial por tipo de carretera.",
      "sourceUrl": "https://www.gob.mx/sict/prensa/anuncia-sict-horarios-de-circulacion-para-el-transporte-de-carga-durante-vacaciones-de-fin-de-ano?idiom=es"
    },
    {
      "titulo": "México | Manifestación de Valor Electrónica",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Calendario publicado en RGCE: importación temporal desde el 1 ene. y definitiva desde el 15 ene. de 2027. Revalidar normativa y documentación.",
      "sourceUrl": "https://sidof.segob.gob.mx/notas/docFuente/5804604"
    },
    {
      "titulo": "Asia–Europa | Recargo PSS",
      "bandera": "",
      "texto": "Maersk: desde el 1 ene., US$1,000 por 20 pies y US$2,000 por 40/45 pies en Lejano Oriente–norte de Europa. Verificar contrato y fecha de cálculo.",
      "sourceUrl": "https://www.maersk.com/fr-fr/news/articles/2026/12/14/pss-update-far-east-asia-to-north-europe-jan"
    },
    {
      "titulo": "India–LatAm | Recargo marítimo",
      "bandera": "https://flagcdn.com/w40/in.png",
      "texto": "Maersk cambia el ECS desde el 1 ene. para embarques del subcontinente indio hacia la costa oeste de Sudamérica, Caribe y Centroamérica. Revisar alcance contractual.",
      "sourceUrl": "https://www.maersk.com/news/articles/2026/12/21/emergency-contingency-surcharge-indian-subcontinent-latin-america"
    },
    {
      "titulo": "Filipinas | Restricciones de reservas",
      "bandera": "https://flagcdn.com/w40/ph.png",
      "texto": "Hapag-Lloyd suspendió nuevas reservas a Manila, Batangas y Subic Bay hasta el 31 dic. por congestión. No es un cierre general de puertos.",
      "sourceUrl": "https://www.hapag-lloyd.com/en/services-information/offices-localinfo/local-news/2026/09/philippines--booking-suspension-for-manila--batangas-and-subic-b.html"
    },
    {
      "titulo": "Brasil | Santos · operación de fin de año",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "Personal administrativo reducido del 28 al 30 dic.; oficinas cerradas el 31 dic. y 1 ene. Tránsito de cargueros suspendido de 19:00 del 31 a 07:00 del 1.",
      "sourceUrl": "https://www.portodesantos.com.br/2026/12/14/atendimentos-administrativos-da-aps-terao-regime-especial-no-final-do-ano-3/"
    },
    {
      "titulo": "Reino Unido | Retorno de contenedores vacíos",
      "bandera": "https://flagcdn.com/w40/gb.png",
      "texto": "Maersk anunció restricciones para devolver contenedores secos vacíos en London Gateway, Tilbury y Southampton hasta nuevo aviso (14 dic.). Confirmar disponibilidad antes del traslado.",
      "sourceUrl": "https://www.maersk.com/news/articles/2026/12/14/empty-container-storage-capacity"
    },
    {
      "titulo": "Medio Oriente | Restricciones de reservas",
      "bandera": "",
      "texto": "Aviso Maersk del 23 dic.: restricciones de reservas para determinados países y equipos, incluidas cargas refrigeradas, y ajustes de costos. Confirmar aceptación por ruta y tipo de carga.",
      "sourceUrl": "https://www.maersk.com/news/articles/2026/12/23/middle-east-operational-update-57"
    },
    {
      "titulo": "Global | Capacidad marítima",
      "bandera": "",
      "texto": "Drewry prevé 7% de salidas canceladas en grandes rutas Este–Oeste entre el 21 dic. y el 24 ene. Verificar itinerario y disponibilidad.",
      "sourceUrl": "https://www.drewry.co.uk/supply-chain-advisors/cancelled-sailings-tracker"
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
      "indicador": "Panamá · calado Neopanamax",
      "valor": "14.94 m",
      "tendencia": "Vigente desde 27 dic. · aviso ACP"
    },
    {
      "indicador": "Maersk · PSS Asia–norte de Europa",
      "valor": "US$2,000",
      "tendencia": "Por 40/45 pies · desde 1 ene. de 2027"
    },
    {
      "indicador": "Drewry · salidas canceladas",
      "valor": "7%",
      "tendencia": "Previsión 18 dic. · 21 dic.–24 ene."
    },
    {
      "indicador": "Drewry WCI global",
      "valor": "US$4,609",
      "tendencia": "por FEU · +6% semanal · 17 dic."
    }
  ],
  "recomendaciones": [
    "Carga aérea EE. UU.: confirmar vuelos y conexiones, contemplar alternativas para embarques críticos y comunicar ETA revisadas.",
    "México: anticipar despachos ante cierres festivos y restricciones SICT; revisar la documentación MVE de enero.",
    "Panamá: confirmar peso aceptado, disponibilidad de tránsito e itinerario con naviera.",
    "Marítimo: verificar recargos, reservas y restricciones de contenedores por ruta y naviera."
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
    "puerto": "Panamá · Canal Neopanamax",
    "tiempo": "14.94 m · desde 27 dic.",
    "estado": "Límite de calado autorizado, no tiempo de demora."
  },
  {
    "puerto": "Filipinas · Manila / Batangas / Subic Bay",
    "tiempo": "Hasta 31 dic. · aviso Hapag-Lloyd",
    "estado": "Suspensión de nuevas reservas por esa naviera; verificar alcance y alternativas."
  },
  {
    "puerto": "Brasil · Santos",
    "tiempo": "28–30 dic. · aviso APS",
    "estado": "Equipos administrativos reducidos; suspensión de entrada y salida de cargueros prevista la noche del 31 dic. Confirmar citas."
  },
  {
    "puerto": "Reino Unido · London Gateway / Tilbury / Southampton",
    "tiempo": "14 dic. · hasta nuevo aviso",
    "estado": "Restricción de devolución de contenedores secos vacíos de Maersk; confirmar vigencia y sitio alternativo."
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
            Otras alertas relevantes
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
      <section className="bg-white"><div className="mx-auto max-w-7xl px-6 py-14 md:px-10"><p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">OPERACIÓN LOGÍSTICA · CORTE 28 DE DICIEMBRE</p><h2 className="mt-3 text-3xl font-bold text-[#003C6F]">Restricciones y demoras operativas</h2><p className="mt-3 max-w-4xl text-sm leading-6 text-gray-600">Avisos operativos relevantes con su fecha de referencia. No son mediciones en vivo; validar las condiciones con el operador antes de comprometer una ETA.</p><div className="mt-7 overflow-x-auto rounded-2xl border border-gray-200"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#003C6F] text-white"><tr><th className="p-4">País / puerto</th><th className="p-4">Fecha o dato</th><th className="p-4">Estado e interpretación</th></tr></thead><tbody>{retrasos.map((r,i)=><tr key={r.puerto} className={i%2===0?"bg-[#F3F5F7]":"bg-white"}><td className="p-4 font-bold text-[#003C6F]">{r.puerto}</td><td className="p-4 font-semibold">{r.tiempo}</td><td className="p-4 text-gray-600">{r.estado}</td></tr>)}</tbody></table></div></div></section>

      {/* MÉTRICAS CLAVE */}
      <section className="bg-[#F3F5F7]">
        <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
          <p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">
            MÉTRICAS CLAVE
          </p>

          <h2 className="mt-3 text-3xl font-bold text-[#003C6F]">
            Indicadores clave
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
