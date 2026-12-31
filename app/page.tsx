import Image from "next/image";

// DATOS EDITABLES — CORTE 31 DICIEMBRE 2026
// CRITERIO EDITORIAL DE VECTOR: seleccionar solo alertas verificables con impacto operativo relevante (tiempo, costo, capacidad, cierres o restricciones), vigentes o anunciadas para fechas próximas. Priorizar tres titulares; resumir el resto por país/ruta, omitir países sin afectación y retirar alertas resueltas, antiguas no revalidadas y duplicados. Limitar seguimiento, métricas y recomendaciones a lo indispensable; fechar cada dato y enlazar su fuente.
const brief = {
  "fecha": "jueves 31 de diciembre de 2026",
  "titulo": "Vector Global Logistics | Radar Logístico Global",
  "subtitulo": "La FAA anticipa posibles restricciones aéreas en seis aeropuertos de EE. UU.; Manzanillo reduce su ventana aduanal por Año Nuevo y China eleva su pronóstico de rachas marítimas. También se prevé una pausa nocturna en Santos y cambios de recargos marítimos desde enero.",
  "noticias": [
    {
      "region": "EE. UU. · CARGA AÉREA",
      "modo": "ALTA · RIESGO DE DEMORAS",
      "imagen": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/San_Francisco_International_Airport_-_aerial_photo.jpg/1280px-San_Francisco_International_Airport_-_aerial_photo.jpg",
      "bandera": "https://flagcdn.com/w40/us.png",
      "titular": "EE. UU.: FAA prevé restricciones aéreas en seis aeropuertos",
      "dato": "El plan operativo 059 de la FAA del 31 dic. (13:00 UTC) prevé una intervención en San Francisco después de las 16:00 UTC y posibles medidas en Austin, San Antonio, Aspen, Vail–Eagle y San Diego después de las 15:00 UTC. Al corte no había programas terminales activos; el clima y la demanda estacional son factores de riesgo.",
      "impacto": "Posibles ajustes de conexiones, itinerarios y ETA de carga aérea; las restricciones previstas no equivalen a cierres confirmados.",
      "accion": "Confirmar itinerario y capacidad con la aerolínea antes de despachar, especialmente si la carga conecta en los aeropuertos señalados.",
      "fotoCredito": "Archivo SFO, 2015 · Russss · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:San_Francisco_International_Airport_-_aerial_photo.jpg",
      "sourceUrl": "https://www.fly.faa.gov/adv/adv_spt?s=09"
    },
    {
      "region": "MÉXICO · MANZANILLO",
      "modo": "ALTA · VENTANA OPERATIVA",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/c/c0/Tractor-semitrailer-semitrailer.jpg",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "titular": "Manzanillo: cierre programado de ruta fiscal por Año Nuevo",
      "dato": "COPOMA informa que hoy, 31 dic., la ruta fiscal atiende de 06:00 a 13:00 h locales. El cierre está programado de las 13:01 hasta las 00:00 del 2 ene., sin servicios extraordinarios; el 2 ene. habrá atención ordinaria de 06:00 a 13:00. El horario general se normaliza el 4 ene.",
      "impacto": "Las cargas pendientes pueden acumularse durante el fin de semana festivo; riesgo de reprogramación de citas, almacenaje y entregas.",
      "accion": "Coordinar con terminal, transporte y agente aduanal la última ventana disponible o la reprogramación para enero.",
      "fotoCredito": "Archivo Campeche, 2005 · M.J. Lewandowski · CC BY-SA 3.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Tractor-semitrailer-semitrailer.jpg",
      "sourceUrl": "https://copoma.com.mx/copoma/index.php/comunicados/aviso-horarios-aduana-manzanillo-fin-de-ano"
    },
    {
      "region": "CHINA · TRANSPORTE MARÍTIMO",
      "modo": "ALTA · ALERTA METEOROLÓGICA",
      "imagen": "https://upload.wikimedia.org/wikipedia/commons/9/9d/Qingdao_port.jpg",
      "bandera": "https://flagcdn.com/w40/cn.png",
      "titular": "China: se intensifica el pronóstico de vientos en rutas marítimas",
      "dato": "El boletín meteorológico marítimo de China del 31 dic. (18:00 hora local) prevé vientos de fuerza 7–8 y rachas 9–10 desde la noche del 31 hasta el 1 ene. en Bohai, mar Amarillo, mar de China Oriental y otras zonas. En partes del estrecho de Taiwán, las rachas podrían alcanzar fuerza 11.",
      "impacto": "Posibles cambios en itinerarios y maniobras de buques; el boletín no confirma cierres de puertos.",
      "accion": "Revalidar ETA, ventanas portuarias y avisos de navieras para rutas del norte y este de China.",
      "fotoCredito": "Archivo Qingdao, 2012 · scebn · CC BY-SA 4.0 · recorte",
      "fotoUrl": "https://commons.wikimedia.org/wiki/File:Qingdao_port.jpg",
      "sourceUrl": "https://www.mot.gov.cn/fuwu/yujingtishi/haiyangtianqigb/202612/t20261230_4230710.html"
    }
  ],
  "vigilancia": [
    {
      "titulo": "Caribe | Vuelos Cuba–EE. UU.",
      "bandera": "https://flagcdn.com/w40/cu.png",
      "texto": "Reuters (30 dic.): varias aerolíneas suspendieron servicios a Cuba y otras ajustaron sus rutas. Iberia anunció cancelaciones hasta el 4 ene. Confirmar disponibilidad de carga y alternativas con cada aerolínea.",
      "sourceUrl": "https://www.reuters.com/world/americas/airlines-suspend-flights-cuba-following-us-military-strikes-2026-12-30/"
    },
    {
      "titulo": "Panamá | Canal Neopanamax",
      "bandera": "https://flagcdn.com/w40/pa.png",
      "texto": "Continúa el calado máximo autorizado de 14.94 m desde el 27 dic., según ACP. Revisar el peso admitido por la naviera; no implica cierre del canal.",
      "sourceUrl": "https://pancanal.com/canal-de-panama-anuncia-ajuste-de-calado-como-parte-de-la-estrategia-hidrica-operacional/"
    },
    {
      "titulo": "México | Carga especializada",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Hoy 31 dic., y el 1, 3 y 6 ene., no circulan equipos especiales de carga indivisible con permiso SICT; no aplica a todo el autotransporte. Revisar el calendario para los días intermedios.",
      "sourceUrl": "https://www.gob.mx/sict/prensa/anuncia-sict-horarios-de-circulacion-para-el-transporte-de-carga-durante-vacaciones-de-fin-de-ano?idiom=es"
    },
    {
      "titulo": "México | Reglas de comercio exterior 2027",
      "bandera": "https://flagcdn.com/w40/mx.png",
      "texto": "Las RGCE 2027, publicadas en el DOF el 29 dic., tienen entrada en vigor general el 1 ene. Revisar cambios en documentación, valor declarado y anexos 13 y 22 con el agente aduanal.",
      "sourceUrl": "https://sidof.segob.gob.mx/notas/5809155"
    },
    {
      "titulo": "Brasil | Santos · operación de fin de año",
      "bandera": "https://flagcdn.com/w40/br.png",
      "texto": "Hoy 31 dic. y mañana 1 ene. no habrá atención administrativa ordinaria. La entrada y salida de buques cargueros se suspende de 19:00 del 31 a 07:00 del 1 (horario local); servicios esenciales de guardia.",
      "sourceUrl": "https://www.portodesantos.com.br/2026/12/14/atendimentos-administrativos-da-aps-terao-regime-especial-no-final-do-ano-3/"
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
      "texto": "Hoy es el último día previsto de suspensión de nuevas reservas de Hapag-Lloyd hacia Manila, Batangas y Subic Bay por congestión. Confirmar reapertura antes de reservar; no implica cierre general de puertos.",
      "sourceUrl": "https://www.hapag-lloyd.com/en/services-information/offices-localinfo/local-news/2026/09/philippines--booking-suspension-for-manila--batangas-and-subic-b.html"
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
      "indicador": "Manzanillo · cierre ruta fiscal",
      "valor": "13:01",
      "tendencia": "31 dic. · hora local · aviso COPOMA"
    },
    {
      "indicador": "China · rachas previstas",
      "valor": "Fuerza 11",
      "tendencia": "31 dic.–1 ene. · máximo local en estrecho de Taiwán"
    },
    {
      "indicador": "Panamá · calado Neopanamax",
      "valor": "14.94 m",
      "tendencia": "Vigente desde 27 dic. · aviso ACP"
    },
    {
      "indicador": "Drewry · salidas canceladas",
      "valor": "7%",
      "tendencia": "Previsión 18 dic. · 21 dic.–24 ene."
    }
  ],
  "recomendaciones": [
    "Carga aérea: revalidar conexiones en EE. UU. y capacidad hacia Cuba antes de confirmar ETA.",
    "México: ajustar citas por el cierre de Manzanillo y revisar las RGCE 2027 y restricciones de carga especial.",
    "Marítimo: confirmar itinerarios en China, horarios de Santos y recargos aplicables desde el 1 ene."
  ]
};
const retrasos = [
  {
    "puerto": "EE. UU. · San Francisco y otros cinco aeropuertos",
    "tiempo": "31 dic. · FAA 059",
    "estado": "Medida prevista en SFO desde 16:00 UTC; posibles medidas en otros cinco desde 15:00 UTC. Ninguna activa al corte de 13:00 UTC."
  },
  {
    "puerto": "Cuba · vuelos internacionales",
    "tiempo": "Hasta 4 ene. · Iberia",
    "estado": "Suspensiones y cambios de itinerario según aerolínea; confirmar capacidad."
  },
  {
    "puerto": "México · Manzanillo",
    "tiempo": "31 dic. 13:01–2 ene. 00:00",
    "estado": "Cierre programado de ruta fiscal, sin servicios extraordinarios; atención ordinaria el 2 ene. de 06:00 a 13:00."
  },
  {
    "puerto": "China · mar Amarillo / mar de China Oriental / estrecho de Taiwán",
    "tiempo": "31 dic.–1 ene. · pronóstico",
    "estado": "Rachas fuerza 9–10; hasta 11 en zonas de Taiwán. No hay cierre confirmado en el boletín."
  },
  {
    "puerto": "Panamá · Canal Neopanamax",
    "tiempo": "14.94 m · desde 27 dic.",
    "estado": "Límite de calado autorizado, no tiempo de demora."
  },
  {
    "puerto": "Filipinas · Manila / Batangas / Subic Bay",
    "tiempo": "Hasta 31 dic. · Hapag-Lloyd",
    "estado": "Último día previsto de suspensión de nuevas reservas; confirmar reapertura con la naviera."
  },
  {
    "puerto": "Brasil · Santos",
    "tiempo": "31 dic. 19:00–1 ene. 07:00",
    "estado": "Suspensión de entrada y salida de buques cargueros; servicios esenciales de guardia."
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
      <section className="bg-white"><div className="mx-auto max-w-7xl px-6 py-14 md:px-10"><p className="text-sm font-bold tracking-[0.15em] text-[#FF3E32]">OPERACIÓN LOGÍSTICA · CORTE 30 DE DICIEMBRE</p><h2 className="mt-3 text-3xl font-bold text-[#003C6F]">Restricciones y demoras operativas</h2><p className="mt-3 max-w-4xl text-sm leading-6 text-gray-600">Avisos operativos relevantes con su fecha de referencia. No son mediciones en vivo; validar las condiciones con el operador antes de comprometer una ETA.</p><div className="mt-7 overflow-x-auto rounded-2xl border border-gray-200"><table className="w-full min-w-[760px] text-left text-sm"><thead className="bg-[#003C6F] text-white"><tr><th className="p-4">País / puerto</th><th className="p-4">Fecha o dato</th><th className="p-4">Estado e interpretación</th></tr></thead><tbody>{retrasos.map((r,i)=><tr key={r.puerto} className={i%2===0?"bg-[#F3F5F7]":"bg-white"}><td className="p-4 font-bold text-[#003C6F]">{r.puerto}</td><td className="p-4 font-semibold">{r.tiempo}</td><td className="p-4 text-gray-600">{r.estado}</td></tr>)}</tbody></table></div></div></section>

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
            Actualización: miércoles 30 de diciembre de 2026. Las restricciones pueden cambiar; las tarifas no son cotizaciones all-in.</span>
        </div>
      </footer>
    </main>
  );
}
