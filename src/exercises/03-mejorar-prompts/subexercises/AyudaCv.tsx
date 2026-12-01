import { useState } from "react";

export function AyudaCv() {
  const [cvLang, setCvLang] = useState<"en" | "es">("en");

  return (
    <div className="mejorar-prompts__sections">
      <section className="mejorar-prompts__card">
        <h2>1. Prompt inicial (genérico):</h2>

        <ul className="mejorar-prompts__list">
          <li>
            <p>Ayúdame con mi CV.</p>
          </li>
        </ul>
      </section>

      <section className="mejorar-prompts__card">
        <h2>2. Respuesta inicial de la IA:</h2>

        <div className="mejorar-prompts__article">
          <p>
            Para el sector <strong>tecnológico</strong>, un CV corporativo
            efectivo debe combinar sobriedad ejecutiva con claridad técnica: los
            reclutadores y líderes de área necesitan ver en los primeros 6
            segundos qué sabes hacer, qué impacto medible has generado y qué
            tecnologías dominas.
          </p>

          <p>
            Aquí tienes la <strong>estructura recomendada</strong> lista para
            rellenar, seguida de las reglas clave para adaptarla a tu perfil:
          </p>

          <h3>Plantilla de CV Corporativo — Tecnología</h3>

          <blockquote className="mejorar-prompts__template">
            <div className="mejorar-prompts__template-section">
              <p>
                <strong>[NOMBRE Y APELLIDO — ej. Rene Rivas]</strong>
              </p>
              <p>
                <strong>Título Profesional</strong>{" "}
                <em>
                  (ej. Desarrollador Full Stack | Arquitecto Cloud | Líder de
                  Proyecto TI)
                </em>
              </p>
              <p>
                Caracas, Venezuela (o Modalidad Remota / Híbrida) · Teléfono ·
                Correo profesional · LinkedIn · GitHub / Portafolio
              </p>
            </div>

            <div className="mejorar-prompts__template-section">
              <p>
                <strong>PERFIL PROFESIONAL</strong>
              </p>
              <p>
                Resumen de 3 a 4 líneas que conecte tus años de experiencia, tu
                especialidad técnica y el valor de negocio que aportas.{" "}
                <em>
                  Ejemplo: &ldquo;Profesional de tecnología con [X] años de
                  experiencia en [área principal, ej. desarrollo de software /
                  infraestructura / análisis de datos]. Especializado en [2-3
                  tecnologías o metodologías clave] y acostumbrado a entornos de
                  alta exigencia, optimizando procesos y entregando soluciones
                  escalables.&rdquo;
                </em>
              </p>
            </div>

            <div className="mejorar-prompts__template-section">
              <p>
                <strong>HABILIDADES TÉCNICAS (STACK)</strong>
              </p>
              <ul className="mejorar-prompts__bullets">
                <li>
                  <p>
                    <strong>Lenguajes / Frameworks:</strong> [Ej. Python,
                    JavaScript/TypeScript, React, Node.js, SQL]
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Cloud / Infraestructura:</strong> [Ej. AWS, Docker,
                    Kubernetes, CI/CD, Linux]
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Datos / Herramientas:</strong> [Ej. PostgreSQL,
                    MongoDB, Git, Jira]
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Metodologías:</strong> [Ej. Scrum, Kanban,
                    Arquitectura de Microservicios]
                  </p>
                </li>
              </ul>
            </div>

            <div className="mejorar-prompts__template-section">
              <p>
                <strong>EXPERIENCIA PROFESIONAL</strong>
              </p>
              <p>
                <strong>[Nombre del Cargo]</strong> |{" "}
                <em>[Nombre de la Empresa]</em> — Ciudad / Remoto
                <br />
                <em>Mes Año – Actualidad</em>
              </p>
              <ul className="mejorar-prompts__bullets">
                <li>
                  <p>
                    <strong>Logro de impacto:</strong> [Verbo de acción] + [qué
                    hiciste] + [resultado cuantificable].{" "}
                    <em>
                      Ej. &ldquo;Lideré la migración de servicios monolíticos a
                      microservicios, reduciendo los tiempos de respuesta en un
                      35%.&rdquo;
                    </em>
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Optimización / Eficiencia:</strong>{" "}
                    <em>
                      Ej. &ldquo;Automaticé los pipelines de despliegue continuo
                      (CI/CD), disminuyendo los errores en producción en un
                      40%.&rdquo;
                    </em>
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Colaboración / Negocio:</strong>{" "}
                    <em>
                      Ej. &ldquo;Coordiné requerimientos técnicos con equipos
                      multifuncionales para entregar 4 lanzamientos críticos
                      dentro del cronograma.&rdquo;
                    </em>
                  </p>
                </li>
              </ul>

              <p>
                <strong>[Nombre del Cargo Anterior]</strong> |{" "}
                <em>[Nombre de la Empresa]</em> — Ciudad / Remoto
                <br />
                <em>Mes Año – Mes Año</em>
              </p>
              <ul className="mejorar-prompts__bullets">
                <li>
                  <p>
                    [Logro o responsabilidad clave enfocada en resultados
                    técnicos o de negocio].
                  </p>
                </li>
                <li>
                  <p>[Logro o responsabilidad clave].</p>
                </li>
              </ul>
            </div>

            <div className="mejorar-prompts__template-section">
              <p>
                <strong>EDUCACIÓN Y CERTIFICACIONES</strong>
              </p>
              <ul className="mejorar-prompts__bullets">
                <li>
                  <p>
                    <strong>[Título Universitario o Técnico]</strong> —{" "}
                    <em>[Institución]</em> (Año)
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Certificaciones relevantes:</strong> [Ej. AWS
                    Certified Solutions Architect, Scrum Master, CompTIA, etc.]
                  </p>
                </li>
              </ul>
            </div>

            <div className="mejorar-prompts__template-section">
              <p>
                <strong>IDIOMAS</strong>
              </p>
              <ul className="mejorar-prompts__bullets">
                <li>
                  <p>
                    <strong>Español:</strong> Nativo
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Inglés:</strong> [Nivel — ej. B2 Intermedio-Alto /
                    Lectura técnica fluida]
                  </p>
                </li>
              </ul>
            </div>
          </blockquote>

          <hr className="mejorar-prompts__divider" />

          <h3>4 Reglas clave para destacar en Tecnología</h3>

          <ol className="mejorar-prompts__numbered">
            <li>
              <p>
                <strong>
                  Prioriza el <em>Stack</em> arriba:
                </strong>{" "}
                En roles técnicos, las habilidades van justo debajo del resumen
                profesional, no al final. Esto facilita tanto la lectura rápida
                de líderes técnicos como los filtros automáticos (ATS).
              </p>
            </li>
            <li>
              <p>
                <strong>Sustituye tareas por impacto:</strong> Evita frases
                pasivas como{" "}
                <em>&ldquo;Responsable del mantenimiento de servidores&rdquo;</em>
                . Usa verbos fuertes y métricas:{" "}
                <em>
                  &ldquo;Administré la infraestructura en la nube garantizando
                  un 99.9% de disponibilidad operativa&rdquo;
                </em>
                .
              </p>
            </li>
            <li>
              <p>
                <strong>Extensión controlada:</strong> Mantén el documento en{" "}
                <strong>1 página</strong> (si tienes menos de 7–8 años de
                experiencia) o máximo <strong>2 páginas</strong> si cuentas con
                trayectoria senior o liderazgo de múltiples proyectos.
              </p>
            </li>
            <li>
              <p>
                <strong>Diseño limpio:</strong> Usa una sola columna, tipografía
                moderna sin serifas (Calibri, Arial, Inter o Roboto en 10–11 pt)
                y evita gráficos de barras o porcentajes subjetivos para medir
                tus habilidades (ej. no pongas &ldquo;Python: 85%&rdquo;).
              </p>
            </li>
          </ol>
        </div>
      </section>

      <section className="mejorar-prompts__card">
        <h2>3. Prompt mejorado:</h2>

        <div className="mejorar-prompts__prompt-box">
          <p>
            Ayúdame con mi CV teniendo en cuenta que soy frontend developer,
            especializado en React.js y Next.js (Incluyendo gran parte de lo
            común en un proyecto como ecosistema, cosas tales como: Tailwind,
            react-hooks-forms, zod, redux, zustand, react router, etc)
          </p>

          <p>
            He hecho cursos de Javascript, Typescript, y buenas prácticas;
            también he hecho cursos de vibe coding responsable, de hecho, lo
            estoy haciendo.
          </p>

          <p>Tengo estos dos archivos como referencia.</p>

          <p>
            También como solo de lectura:
            <br />
            www.linkedin.com/in/rene-reinaldo-rivas-pachon
          </p>

          <p>
            Con esto a la mano, quiero armar un cv que sea sólido, consistente,
            congruente, preciso y al grano, pero su vez tenga un lenguaje
            cautivador, de enganche, no exagerado, lo necesario.
          </p>

          <p>
            Recordar que esto es para gente reclutadora de RRHH, así que si
            puedes buscar información oficial y verificable de prácticas
            laborales de cómo ellos hacen las búsquedas y en qué se basan para
            elegir, sería mucho más fácil.
          </p>

          <p>
            Me gusta la honestidad y el pragmatismo para no vender lo que no soy,
            pero sí para vender mis fortalezas.
          </p>

          <p>
            Haz las preguntas que necesites, ve las tendencias actuales de
            escritura y cómo puedes ayudarme realmente con mi cv.
          </p>

          <p>Pregunta todo lo que necesites.</p>

          <div className="mejorar-prompts__meta-note">
            <p>
              <strong>Documentos de referencia adjuntos en la sesión:</strong>{" "}
              CV anterior (Canva), perfil de LinkedIn en PDF, Auditoría
              Ejecutiva de Banca por Internet Corporativa (2025–2026) y 4 cartas
              de recomendación verificables de Teravision Technologies (sin
              exponer datos personales de terceros en el repositorio).
            </p>
          </div>
        </div>
      </section>

      <section className="mejorar-prompts__card">
        <h2>4. Proceso iterativo (preguntas, respuestas y refinamientos):</h2>

        <p className="mejorar-prompts__lead">
          Este ejercicio se refinó en cinco rondas de preguntas, verificación
          de consistencia entre documentos y filtro de honestidad antes de
          generar las versiones finales. Despliega cada ronda para revisar el
          proceso completo:
        </p>

        <div className="mejorar-prompts__details-group">
          <details className="mejorar-prompts__details">
            <summary className="mejorar-prompts__summary">
              Ronda 1: Idioma, inconsistencias entre documentos, seniority y
              prácticas ATS
            </summary>

            <div className="mejorar-prompts__details-body">
              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">IA</span>

                <p>
                  Ya revisé a fondo tus tres documentos: tu{" "}
                  <strong>CV anterior</strong> (hasta Teravision), tu{" "}
                  <strong>perfil actual de LinkedIn</strong> (que ya incluye tu
                  etapa en Pranical y Banco Exterior) y la{" "}
                  <strong>
                    Auditoría Ejecutiva de Banca por Internet Corporativa
                    (2025-2026)
                  </strong>
                  .
                </p>

                <p>
                  Tienes un perfil sumamente sólido con métricas auditadas de
                  altísimo valor para RRHH y líderes técnicos (como haber
                  liderado el índice de impacto #1 del equipo, crear 124 de las
                  133 suites de pruebas con &gt;2.700 chequeos, y reducir el peso
                  de los bundles en ~24%).
                </p>

                <p>
                  Para asegurar que el CV sea pragmático, honesto, libre de
                  inconsistencias y adaptado exactamente a las prácticas
                  actuales de selección de talento, necesito hacerte unas
                  preguntas clave antes de redactar la versión final:
                </p>

                <h3>1. Idioma y Mercado Objetivo</h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>¿En qué idioma quieres el CV?</strong> (Tu CV
                      anterior y tu LinkedIn están en inglés, pero tu consulta
                      es en español; si buscas roles remotos internacionales, lo
                      ideal es inglés, pero si apuntas a banca/empresas locales
                      o LATAM, conviene en español o tener ambas versiones).
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        ¿A qué tipo de empresas y modalidad apuntas?
                      </strong>{" "}
                      (Ej. Fintech/banca internacional, startups SaaS remotas en
                      EE. UU./Europa, empresas locales en Venezuela).
                    </p>
                  </li>
                </ul>

                <h3>
                  2. Aclaración de Inconsistencias entre Documentos (Crucial
                  para RRHH)
                </h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Años de experiencia:</strong> En tu CV viejo dice{" "}
                      <em>&ldquo;over 6 years&rdquo;</em> (incluyendo Ingeniería
                      Kinetic de 2016 a 2019), pero en tu LinkedIn dice{" "}
                      <em>&ldquo;4+ years&rdquo;</em> y omite Kinetic. Para un
                      reclutador que cruza el CV con LinkedIn, esa diferencia
                      salta a la vista.{" "}
                      <strong>
                        ¿Cómo prefieres manejar tu fecha de inicio real y la
                        experiencia de 2016-2019?
                      </strong>
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Relación Pranical / Banco Exterior:</strong> En
                      LinkedIn figura Pranical (Mar–Jun 2026) como contractor y
                      luego Banco Exterior (Jul 2026–Presente), mientras que el
                      informe audita tu ventana continua en el proyecto de marzo
                      a noviembre de 2026.{" "}
                      <strong>
                        ¿Prefieres presentarlo como dos puestos separados (tal
                        cual LinkedIn) o unificados bajo el mismo proyecto
                        bancario aclarando la transición de contractor a
                        contratación directa?
                      </strong>
                    </p>
                  </li>
                </ul>

                <h3>3. Enfoque del Rol y Nivel de Detalle</h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Nivel de seniority al que postulas:</strong> En
                      Teravision figurabas como{" "}
                      <em>Semi Senior / Intermediate</em> y actualmente eres{" "}
                      <em>Senior Frontend Developer</em>.{" "}
                      <strong>
                        ¿Apuntas exclusivamente a posiciones Senior, o también
                        te interesa postular a roles Mid-Senior?
                      </strong>
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Vibe Coding / Ingeniería Asistida por IA:
                      </strong>{" "}
                      En LinkedIn ya tienes un excelente enfoque de{" "}
                      <em>Systematic AI-Assisted Engineering</em> (reglas de
                      agentes, MCP, playbooks).{" "}
                      <strong>
                        ¿Quieres que lo enfoquemos con ese lenguaje
                        corporativo/técnico (ideal para evitar prejuicios de
                        RRHH frente al término informal &ldquo;vibe
                        coding&rdquo;) y mencionar los cursos en curso en la
                        sección de educación?
                      </strong>
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Confidencialidad:</strong> El informe ejecutivo
                      omite datos sensibles por estándar bancario.{" "}
                      <strong>
                        ¿Estás cómodo nombrando explícitamente a &ldquo;Banco
                        Exterior&rdquo; (como ya está en tu LinkedIn) o
                        prefieres mantenerlo bajo un nombre genérico en el CV?
                      </strong>
                    </p>
                  </li>
                </ul>

                <h3>
                  Lo que aplicaré de las mejores prácticas actuales de RRHH y
                  ATS:
                </h3>

                <ol className="mejorar-prompts__numbered">
                  <li>
                    <p>
                      <strong>
                        Regla de los 6-10 segundos y escaneo en &ldquo;F&rdquo;:
                      </strong>{" "}
                      Los reclutadores buscan primero título del cargo, stack
                      principal y empresas recientes. Pondremos tu propuesta de
                      valor y stack core en el primer tercio de la página.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Fórmula XYZ de Google (Logro + Métrica + Cómo):
                      </strong>{" "}
                      En lugar de listar tareas (&ldquo;usé React y Zod&rdquo;),
                      usaremos tus datos auditados (
                      <em>
                        &ldquo;Reduje los tiempos de build en ~59% y el bundle
                        JS en ~24% mediante code-splitting y selectores atómicos
                        en Zustand&rdquo;
                      </em>
                      ).
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Optimización ATS (Applicant Tracking Systems):
                      </strong>{" "}
                      Formato limpio de una sola columna (sin barras de progreso
                      ni gráficos que rompen los lectores automáticos), usando
                      las palabras clave exactas que buscan los filtros (React
                      19, Next.js App Router, TypeScript, Zod, React Hook Form,
                      Zustand, OWASP, CI/CD).
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Extensión:</strong> 1 a 2 páginas máximo,
                      condensando tus proyectos antiguos (2016–2020) para darle
                      el 70% del protagonismo a tu impacto reciente en
                      arquitectura, seguridad y rendimiento.
                    </p>
                  </li>
                </ol>

                <p>
                  Respóndeme estas preguntas y armamos el documento listo para
                  usar.
                </p>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">Mi respuesta</span>

                <p>
                  ¿En qué idioma quieres el CV? Tener ambas versiones.
                </p>

                <p>
                  ¿A qué tipo de empresas y modalidad apuntas? Sector tecnológico
                  con zona horaria cercana a venezuela y mercado laboral de
                  estados unidos, preferiblemente.
                </p>

                <p>
                  Años de experiencia: Quita Kinetic
                </p>

                <p>
                  Relación Pranical / Banco Exterior: EL mismo proyecto
                  aclarando que fue una transición.
                </p>

                <p>
                  Nivel de seniority al que postulas: Roles Senior a menos que
                  los mid ofrezcan más de 3000$.
                </p>

                <p>
                  Vibe Coding / Ingeniería Asistida por IA: Sí, por ahora el
                  curso de fernando herrera de vibe coding responsable.
                </p>

                <p>
                  Confidencialidad: Estoy cómodo nombrando explícitamente al
                  banco exterior, manteniendo datos sensibles ocultos, sólo lo
                  que me representa.
                </p>

                <p>
                  No sé si algo se me está escapando, puedes preguntar más.
                </p>
              </div>
            </div>
          </details>

          <details className="mejorar-prompts__details">
            <summary className="mejorar-prompts__summary">
              Ronda 2: Años de experiencia, portafolio, inglés y formación
              autodidacta
            </summary>

            <div className="mejorar-prompts__details-body">
              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">IA</span>

                <p>
                  Excelente, ya tenemos el panorama casi completo y muy claro
                  para alinear el CV con las expectativas de reclutadores de
                  tecnología en EE. UU. / zona horaria EST (América) y hacerlo
                  100% coherente con tu LinkedIn.
                </p>

                <p>
                  Detecté solo <strong>4 detalles finos</strong> al cruzar los
                  documentos para evitar cualquier ruido en una entrevista o
                  filtro de RRHH:
                </p>

                <ol className="mejorar-prompts__numbered">
                  <li>
                    <p>
                      <strong>
                        Cálculo exacto de años de experiencia (Sin Kinetic):
                      </strong>{" "}
                      Al quitar Kinetic (2016–2019), tu línea de tiempo empieza
                      en <strong>Octubre/Diciembre 2019</strong> (Ubicutus)
                      hasta <strong>Diciembre 2026</strong> (actualidad). Eso
                      suma <strong>~6.5 a 7 años reales de experiencia</strong>{" "}
                      (descontando el breve hueco de Sep 2025 a Feb 2026). En tu
                      LinkedIn actual dice <em>&ldquo;4+ years&rdquo;</em>, lo
                      cual te subestima.{" "}
                      <strong>
                        ¿Te parece bien que coloquemos &ldquo;6+ years of
                        experience&rdquo; (y te sugiero actualizar ese número en
                        LinkedIn para que coincidan)?
                      </strong>
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Enlace de Portafolio y GitHub:</strong> En tu CV
                      anterior tienes un hipervínculo a{" "}
                      <em>&ldquo;Portfolio&rdquo;</em> (sin la URL escrita), y
                      en LinkedIn aparece <code>github.com/reinaldorrivas</code>
                      . Los reclutadores en EE. UU. y los sistemas ATS necesitan
                      las URLs completas visibles.{" "}
                      <strong>
                        ¿Cuál es la URL exacta de tu portafolio (si sigue
                        activo) o dejamos solo LinkedIn y GitHub?
                      </strong>
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Nivel de Inglés:</strong> En tu CV viejo figura{" "}
                      <code>English (B2 Upper Intermediate)</code> y en LinkedIn
                      tienes el certificado <code>EF SET</code>. Como apuntas al
                      mercado de EE. UU. remoto (roles &gt;$3,000 USD),{" "}
                      <strong>
                        ¿tu nivel actual conversacional/técnico sigue siendo B2
                        o ya lo manejas como C1 / Full Professional Proficiency?
                      </strong>
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Educación Formal (Universitaria / Técnica):
                      </strong>{" "}
                      En tu CV anterior solo aparecen cursos de Udemy (Fernando
                      Herrera, Juan Pablo De la Torre) y en LinkedIn no aparece
                      educación universitaria. Para muchas empresas de EE. UU.,
                      aunque no exigen título si hay experiencia sólida, es
                      bueno saberlo:{" "}
                      <strong>
                        ¿tienes alguna carrera universitaria/TSU (completa o en
                        curso) o nos mantenemos estrictamente en formación
                        autodidacta / certificaciones técnicas?
                      </strong>
                    </p>
                  </li>
                </ol>

                <p>
                  Si me confirmas estos 4 puntos (y si quieres que te entregue
                  los CVs directamente aquí en texto estructurado listo para
                  copiar o también generados en <strong>PDF descargable</strong>
                  ), procedo a redactar ambas versiones (Inglés y Español) con
                  la máxima calidad.
                </p>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">Mi respuesta</span>

                <p>Sí, pon 6+</p>

                <p>
                  Creo que mi cv como fue hecho en canvas te envía al URL, de no
                  ser así, ponlo y ya.
                </p>

                <p>Sigo en b2 de inglés.</p>

                <p>No tengo carrera, soy autodidacta.</p>

                <p>
                  No sé si hay otro detalle y hagas otro barrido para luego
                  hacer otra ronda de preguntas.
                </p>
              </div>
            </div>
          </details>

          <details className="mejorar-prompts__details">
            <summary className="mejorar-prompts__summary">
              Ronda 3: Profundización en Teravision (2021–2025), fechas y
              referencias
            </summary>

            <div className="mejorar-prompts__details-body">
              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">IA</span>

                <p>
                  Al cruzar línea por línea tus tres documentos, detecté cuatro
                  puntos clave que conviene cerrar antes de redactar las
                  versiones finales en inglés y español:
                </p>

                <h3>
                  1. El punto más importante para reclutadores de EE. UU.:
                  Teravision Technologies (2021–2025)
                </h3>

                <p>
                  Tu etapa actual en Banco Exterior / Pranical tiene métricas
                  auditadas de altísimo impacto. Sin embargo, tu experiencia más
                  larga —<strong>Teravision Technologies (4 años y 8 meses)</strong>
                  — actualmente solo enumera librerías y una lista de proyectos (
                  <code>PrimaryBid</code>, <code>APMMUSIC</code>,{" "}
                  <code>TechInsights</code>, <code>CreatorSpace</code>,{" "}
                  <code>JDoe</code>, <code>Dubsado</code>,{" "}
                  <code>You Click and Train</code>, <code>RAMS</code>) sin
                  logros ni impacto medible. Para un reclutador estadounidense
                  que filtra perfiles Senior (&gt; $3,000 USD), casi 5 años
                  descritos solo como lista de herramientas puede dar la
                  impresión de que tu madurez arquitectónica es reciente.
                </p>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>
                        ¿Qué 2 o 3 logros concretos o responsabilidades de peso
                        puedes destacar de esa etapa?
                      </strong>{" "}
                      (Por ejemplo: liderazgo técnico de algún equipo o módulo,
                      migraciones de versiones/arquitectura, optimizaciones de
                      carga, mentoría a desarrolladores junior, o el impacto
                      puntual en clientes como Dubsado, PrimaryBid o APMMUSIC).
                    </p>
                  </li>
                </ul>

                <h3>
                  2. Inconsistencias menores de fechas y ubicación (CV vs.
                  LinkedIn)
                </h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Fechas en Ubicutus:</strong> En tu CV anterior
                      figura <code>Octubre 2019 – Agosto 2020</code>, mientras
                      que en LinkedIn aparece{" "}
                      <code>Diciembre 2019 – Julio 2020</code>.{" "}
                      <strong>
                        ¿Cuál es el rango exacto con el que nos quedamos para
                        unificar ambos?
                      </strong>
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Ubicación y zona horaria:</strong> Tu LinkedIn
                      muestra <code>Tejerías, Aragua</code> en el encabezado y{" "}
                      <code>Caracas</code> en la sección de contacto. Para
                      aplicar a empresas remotas en EE. UU., la mejor práctica
                      es mostrar{" "}
                      <code>
                        Caracas, Venezuela (UTC-4 / EST Compatible — Remote)
                      </code>{" "}
                      para dejar clara tu compatibilidad horaria de inmediato.{" "}
                      <strong>¿Te parece bien estandarizarlo así?</strong>
                    </p>
                  </li>
                </ul>

                <h3>3. URL de tu Portafolio</h3>

                <p>
                  Al extraer el texto de tu CV anterior (hecho en Canva), solo
                  aparece la palabra <em>&ldquo;Portfolio&rdquo;</em> sin la
                  dirección web escrita. Los sistemas ATS y los reclutadores que
                  imprimen o revisan rápido el PDF necesitan la URL visible.
                </p>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>¿Cuál es la URL exacta de tu portafolio</strong>{" "}
                      (si sigue activo y quieres mostrarlo), o dejamos
                      únicamente tu <strong>LinkedIn</strong> (
                      <code>linkedin.com/in/rene-reinaldo-rivas-pachon</code>) y{" "}
                      <strong>GitHub</strong> (
                      <code>github.com/reinaldorrivas</code>)?
                    </p>
                  </li>
                </ul>

                <h3>4. Ajuste de precisión y formato de entrega</h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Dato de pruebas automatizadas:</strong> En
                      LinkedIn mencionas <code>110+ test suites</code>, mientras
                      que el informe ejecutivo certifica que creaste{" "}
                      <code>124 suites</code> (de 133 totales, con &gt;2.700
                      chequeos). En el CV usaremos la cifra auditada (
                      <code>124+ automated test suites / 2,700+ checks</code>)
                      por ser más precisa y favorable.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Formato final:</strong> Con tus respuestas a los 3
                      puntos anteriores,{" "}
                      <strong>
                        ¿quieres que te entregue ambos CVs (Inglés y Español)
                        tanto en texto estructurado aquí mismo como en archivos
                        PDF descargables
                      </strong>{" "}
                      con diseño limpio y compatible con ATS?
                    </p>
                  </li>
                </ul>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">Mi respuesta</span>

                <p>
                  Primarybid fue mi primer proyecto, lo que se quería era
                  expandir funcionalidades, yo estuve integrando módulos nuevos a
                  la parte de frontend, más que todo estéticos en
                  Vues.js/Nuxt.js
                </p>

                <p>
                  Apmmusic estuve en la creación del módulo de proyectos o
                  migración del mismo (Puedes buscar acerca de la plataforma, se
                  renovó por completo) Estuve de lleno en la parte de proyectos
                  musicales, vista y lógica de la vista de creación de proyectos
                  con sub proyectos, manteniendo su relación, maquetado de la
                  vista con buenas prácticas de BEM usando react, redux y
                  formik... luego se migró a typescript, se quiitó formik y yup
                  y se hizo soluciones más custom para poder hacer el proyecto
                  más seguro y más in house. También estuve en la creación de
                  proyectos colaborativos del lado del front tipo google docs,
                  pero para APMMUSIC. Se debe tener en cuenta que Colaborative
                  Projects era un módulo completamente nuevo, estuve en la
                  adaptación visual a mobile, corrección de errores... Creé un
                  canal de comunicación directa con QA para agilizar la
                  comunicación, como proactividad.
                </p>

                <p>
                  Linkedin muestra lo que le da la gana, yo estoy en caracas
                  venezuela.
                </p>

                <p>
                  JDOE es básicamente la plataforma notonlyme.org, estuve en la
                  creación y rescate de un proyecto fallido para las naciones
                  unidas, es decir las UNHCR en mes y medio recuperar 9 meses de
                  mal desarrollo en REact, la creación de la plataforma de
                  denuncias por abuso a los refugiados o personal interno de las
                  UNHCR. Refactorización y rescate de funciones mal hechas y a
                  medio camino y poder hacer un producto viable que hoy por hoy
                  está en funcionamiento, tuve qué optimizar mucho código y
                  homologarlo para ser más homogéneo y manejable. LA cosa es que
                  no pudimos refactorizar, sino con lo que había, tuve que
                  optimizar, arreglar, realizar la adaptación mobile web
                  responsive y reparar módulos que habían declarados como
                  realizados o completados. Se logró el objetivo y se extendió
                  el contrato 6 meses más.
                </p>

                <p>
                  CreatorSpace era una plataforma para conectar varios productos
                  de plataforma como ifoxy (No recuerdo) onlyfans y todo bajo
                  una misma plataforma. Estaba usando Vue en ese momento, estaba
                  totalmente en la parte de creación de módulos consumiendo
                  endpoints con formik presentación de información y diseño
                  responsive.
                </p>

                <p>
                  TechInsights en su momento adquirió varias empresas y estuve
                  trabajando en angular absorbiendo gran parte de las suites
                  adquiridas de las empresas adquiridas bajo su plataforma, así
                  que estuve en la migración de esos módulos bajo angular,
                  tuvimos sonarcube y estándares de calidad en el proyecto con
                  grupos multiculturales, varias personas de latam, europa,
                  estados unidos, canadá y la india.
                </p>

                <p>
                  Dubsado estaba migrando todo de angular js a React con React
                  tanstack router... su plataforma completa estaba migrándose,
                  primero estaba migrando la parte pública que es la parte de
                  los clientes de los clientes de dubsado y luego estuve en la
                  parte principal completando la migración en varios de sus
                  módulos de la plataforma, sobre todo en la parte de contratos
                  personalizados, el schedule con el envío de correos y la
                  refactorización de muchas funcionalidades a paquetes similares
                  como luxon en su momento en vez de lo que tenían que era
                  datefns si no me equivoco... pero a partir de ellos tenían
                  muchas libs, customhooks que fui creando para poder replicar
                  su comportamiento y a su vez actualizar el producto.
                </p>

                <p>
                  You click and train era un producto interno de Teravision que
                  querían usar con next.js para crear un gestor de canchas
                  deportivas, entrenadores y padres interesados a esas clases...
                  ahí fueron módulos dónde se puso en práctica el uso de la ia
                  como herramienta principal de construcción.
                </p>

                <p>
                  Yo senté el sistema de directorios y paquetes que usamos de
                  acuerdo al proyecto y con eso los diseñadores usaron los
                  bloques de diseño del shadcn, next.js y el uso de la app más
                  del lado del servidor para aumentar su rendimiento.
                </p>

                <p>
                  RAMS era resource administrator magament system dónde
                  estábamos creando un sistema de gestión de personal a la
                  medida para dejar de usar excel y el sistema detecte de forma
                  automatizada el personal sin trabajo o que ya no estaba en
                  proyectos, poder asignar de forma automatizada según el stack
                  tecnológico, ver los que tenían mucha carga para liberar y
                  poder crear fácilmente teams aumentados según las necesidades
                  técnicas del cliente.
                </p>

                <p>Fechas en Ubicutus: el de mi cv</p>

                <p>
                  Además, tengo las cartas de recomendación verificables de
                  Teravision, sin contar que puedes ver los comentarios de la
                  sección recomendaciones recibidas.
                </p>
              </div>
            </div>
          </details>

          <details className="mejorar-prompts__details">
            <summary className="mejorar-prompts__summary">
              Ronda 4: Prácticas ATS aplicadas, filtro de honestidad en
              APMMUSIC (SendGrid) y sincronización con LinkedIn
            </summary>

            <div className="mejorar-prompts__details-body">
              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">
                  IA — prácticas ATS y borrador inicial
                </span>

                <p>
                  Con toda la información cruzada de tu historial, tus métricas
                  auditadas y tus cartas de recomendación, ya tenemos una base
                  sólida y 100 % verificable.
                </p>

                <p>
                  Prácticas reales de selección técnica en EE. UU. y sistemas
                  ATS (Greenhouse, Lever, Workday) aplicadas en la estructura:
                </p>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Filtro ATS (lectura automática):</strong> Los
                      sistemas de seguimiento descartan o desordenan CVs de dos
                      columnas (como los diseños tradicionales de Canva), barras
                      de porcentaje de habilidades o tablas complejas. Una
                      estructura de{" "}
                      <strong>
                        una sola columna con encabezados estándar
                      </strong>{" "}
                      garantiza que el 100 % de tus palabras clave se indexen.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Escaneo en &ldquo;F&rdquo; de 6 a 10 segundos
                        (Reclutadores humanos):
                      </strong>{" "}
                      En la primera mirada buscan tres cosas en el tercio
                      superior: <strong>título exacto del rol</strong>,{" "}
                      <strong>stack principal</strong> (<code>React 19</code>,{" "}
                      <code>Next.js 15</code>, <code>TypeScript</code>) y{" "}
                      <strong>compatibilidad horaria</strong> (
                      <code>UTC-4 / EST Compatible</code>).
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Fórmula XYZ de Google (Logro + Métrica + Cómo):
                      </strong>{" "}
                      Los reclutadores técnicos descartan listas pasivas de
                      herramientas (<em>&ldquo;usé React y Redux&rdquo;</em>).
                      Cada viñeta está redactada demostrando qué lograste, con
                      qué cifra real y mediante qué arquitectura.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Búsqueda Booleana en LinkedIn:</strong> Incluimos
                      los términos exactos que usan los <em>Tech Recruiters</em>{" "}
                      en sus filtros (<code>App Router</code>,{" "}
                      <code>Server Components</code>, <code>Zustand</code>,{" "}
                      <code>React Hook Form</code>, <code>Zod</code>,{" "}
                      <code>OWASP</code>, <code>CI/CD</code>,{" "}
                      <code>Automated Testing</code>).
                    </p>
                  </li>
                </ul>

                <p>
                  <strong>
                    Tres ajustes rápidos recomendados para sincronizar tu
                    LinkedIn:
                  </strong>
                </p>

                <ol className="mejorar-prompts__numbered">
                  <li>
                    <p>
                      <strong>Años de experiencia en el Summary:</strong> Cambia{" "}
                      <code>&ldquo;4+ years of experience&rdquo;</code> por{" "}
                      <code>&ldquo;6+ years of experience&rdquo;</code>.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Fechas de Ubicutus:</strong> Actualiza el rango de{" "}
                      <code>&ldquo;December 2019 - July 2020&rdquo;</code> a{" "}
                      <code>&ldquo;October 2019 - August 2020&rdquo;</code>.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Recomendaciones:</strong> Ya cuentas con 4 cartas
                      formales excelentes de <strong>Shirley Pérez</strong>{" "}
                      (PM), <strong>María Fernanda Cordobés</strong> (Tech
                      Lead), <strong>Adriana Olivares</strong> (PM) y{" "}
                      <strong>Miguel Alejandro Palazzo</strong> (Tech Lead) que
                      conviene reflejar directamente en la sección{" "}
                      <em>Recommendations</em> de LinkedIn.
                    </p>
                  </li>
                </ol>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">
                  Mi aporte — referencia de compañero sobre APMMUSIC
                </span>

                <p>
                  <strong>Frontend Engineer — Teravision Technologies</strong>
                  <br />
                  Client: U.S.-based B2B media licensing platform (SaaS) · 2021 –
                  2025
                </p>

                <p>
                  Frontend engineer on the client&apos;s main web platform: a
                  large Next.js/React monorepo serving enterprise customers who
                  search, organize, collaborate on and download licensed media
                  content. Worked across almost every product area through
                  several major releases: the full platform redesign, the public
                  beta, and a major version launch. Also worked on
                  authentication, data migration and performance.
                </p>

                <p>
                  <em>
                    Áreas cubiertas en el documento de referencia: Collaborative
                    Projects (real-time team collaboration), Project management
                    (core product area, 140+ tickets), Downloads &amp; email
                    delivery (SendGrid), Search &amp; history, Authentication,
                    backend &amp; data (AWS Cognito, DynamoDB, CloudFormation),
                    Performance, Platform redesign &amp; UI quality y Testing
                    &amp; code quality (Jest, RTL).
                  </em>
                </p>

                <p>
                  me dio esto un pana para añadir a mis responsabilidades de
                  APMMUSIC =)
                </p>
              </div>

              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">
                  IA — filtro de honestidad y proporción
                </span>

                <p>
                  Buen insumo para enriquecer el contexto técnico de{" "}
                  <strong>APMMUSIC</strong>, pero aplicamos un filtro estricto
                  de honestidad y proporción para no inflar el CV ni mezclar
                  métricas ajenas:
                </p>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Lo que sí incorporamos:</strong> El contexto real
                      del producto (
                      <strong>
                        plataforma SaaS B2B de licenciamiento musical en EE. UU.
                      </strong>{" "}
                      sobre un monorepo <strong>Next.js/React</strong>), el
                      trabajo durante el{" "}
                      <strong>rediseño integral y beta pública</strong>, el
                      detalle técnico de{" "}
                      <strong>Proyectos y Subproyectos</strong> (jerarquía,
                      acciones masivas en Redux, comentarios por ítem, carga
                      bajo demanda de versiones de pistas y paginación), y el
                      módulo nuevo de <strong>Proyectos Colaborativos</strong>{" "}
                      (invitaciones en dos pasos, permisos por rol, comentarios
                      anidados, centro de notificaciones, adaptación móvil y
                      migración de JS a TypeScript).
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Lo que descartamos por honestidad:</strong> Los
                      números finales (
                      <em>
                        300+ tickets, ~390 commits, ~30.000 líneas de código
                      </em>
                      ), ya que corresponden a las estadísticas individuales de
                      Git/Jira de tu compañero, y los puntos de
                      infraestructura/backend (
                      <strong>
                        AWS Cognito, DynamoDB, CloudFormation, SendGrid
                      </strong>
                      ), salvo que tú también los hayas tocado directamente.
                    </p>
                  </li>
                </ul>

                <p>
                  ¿Participaste también en alguna de las tareas de{" "}
                  <strong>AWS Cognito, DynamoDB o SendGrid</strong> en APMMUSIC
                  para incluirlas, o dejamos el bloque exactamente así y te
                  genero ya los archivos finales descargables en{" "}
                  <strong>PDF</strong> (o <strong>Word .docx</strong>)?
                </p>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">Mi respuesta</span>

                <p>
                  En los correos por sendgrid plantillas... pero más nada., ahora
                  dame el producto final de todo esto.
                </p>
              </div>
            </div>
          </details>

          <details className="mejorar-prompts__details">
            <summary className="mejorar-prompts__summary">
              Ronda 5: Métricas propias verificadas de Teravision y depuración
              final (sin DynamoDB ni Cognito)
            </summary>

            <div className="mejorar-prompts__details-body">
              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">
                  Mi aporte — perfil técnico verificado (Teravision)
                </span>

                <p>
                  Me pasaron esto, sólo que la parte de dynamo no es lo que
                  quiero, porque no lo hice si lo está poniendo.
                </p>

                <p>
                  <strong>
                    Resumen verificado de APMMUSIC (Teravision Technologies ·
                    2021 – 2025):
                  </strong>
                </p>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Cifras reales del proyecto:</strong> ~4 años en el
                      proyecto · 300+ tickets de Jira · ~390 commits y 125+ PRs
                      integrados · ~30.000 líneas de código.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Alcance verificado:</strong> Contribuidor
                      principal del área core de Proyectos (140+ tickets),
                      ownership del frontend de Proyectos Colaborativos,
                      descargas con plantillas dinámicas en SendGrid, Búsquedas
                      Recientes/Guardadas, mejoras de rendimiento y 200+
                      defectos de QA/beta resueltos.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Evaluación de perfil técnico:</strong> Frontend
                      Engineer mid-level sólido, cerca de senior.
                    </p>
                  </li>
                </ul>

                <p>
                  Eso corresponde a mi cuenta corporativa en Teravision. No sé
                  si esta info esté más afinada.
                </p>
              </div>

              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">
                  IA — validación y filtro de veracidad
                </span>

                <p>
                  Sí, esta información está{" "}
                  <strong>
                    mucho más afinada y es oro puro para tu CV
                  </strong>
                  , porque proviene directamente de tu historial en Teravision y
                  respalda con números reales tu paso por la empresa sin
                  atribuirte métricas ajenas.
                </p>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Tus propias métricas verificadas:</strong> Ahora
                      puedes respaldar tu etapa en APMMUSIC con cifras 100 %
                      tuyas: <strong>300+ tickets de Jira completados</strong>,{" "}
                      <strong>200+ defectos de QA/beta resueltos</strong>,{" "}
                      <strong>~390 commits y 125+ PRs integrados</strong>, y
                      liderazgo en el área de{" "}
                      <strong>Proyectos (140+ tickets)</strong>. Para un
                      reclutador de EE. UU., eso demuestra constancia y
                      capacidad de entrega sostenida durante 4 años.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Coherencia total en tu evolución profesional:
                      </strong>{" "}
                      La evaluación interna al final (
                      <em>
                        &ldquo;Frontend Engineer mid-level sólido, cerca de
                        senior&rdquo;
                      </em>{" "}
                      en 2021–2025) encaja de forma natural y honesta con tu
                      historia: consolidaste un nivel Semi-Senior muy fuerte en
                      Teravision y diste el salto a{" "}
                      <strong>Senior Frontend Developer</strong> en Banco
                      Exterior en 2026 (donde además superaste por completo las
                      áreas de mejora de aquella etapa, pasando a liderar
                      arquitectura y 124+ suites de pruebas).
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Filtro estricto de veracidad:</strong> Eliminamos
                      por completo <strong>DynamoDB</strong> (y{" "}
                      <strong>CloudFormation</strong>, salvo que me indiques lo
                      contrario), conservando <strong>SendGrid</strong>{" "}
                      (plantillas dinámicas) y <strong>AWS Cognito</strong>{" "}
                      (integración de tokens en llamadas API y simplificación del
                      flujo eliminando la dependencia de SSR).
                    </p>
                  </li>
                </ul>

                <p>
                  ¿Confirmas que la parte de <strong>AWS Cognito</strong>{" "}
                  (tokens en las llamadas API) también la trabajaste tú para
                  dejarla incluida, y te genero de una vez los{" "}
                  <strong>PDF y Markdown actualizados</strong> (en inglés y
                  español)?
                </p>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">Mi respuesta</span>

                <p>la quitas también... y me das el cv definitivo.</p>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">
                  Mi corrección
                </span>

                <p>
                  PrimaryBid y CreatorSpace son otros proyectos externos tal
                  cual apm y los otros, los únicos internos son RAMS y You Click
                  and Train
                </p>
              </div>

              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">IA</span>

                <p>
                  Corrigiendo esa distinción en las cuatro versiones (PDF y
                  Markdown en inglés y español) para separar claramente los
                  proyectos externos de clientes (PrimaryBid y CreatorSpace) de
                  los productos internos (You Click and Train y RAMS).
                </p>
              </div>
            </div>
          </details>
        </div>
      </section>

      <section className="mejorar-prompts__card">
        <h2>
          5. Respuesta definitiva de la IA (CVs finales compatibles con ATS):
        </h2>

        <p className="mejorar-prompts__lead">
          Listo: tanto los PDF como los archivos Markdown quedaron actualizados
          con tus cifras verificadas de Teravision y 100 % libres de DynamoDB y
          Cognito. Alterna entre ambas versiones finales (con datos de contacto
          anonimizados para el repositorio):
        </p>

        <div
          className="mejorar-prompts__lang-switch"
          role="group"
          aria-label="Idioma del CV final"
        >
          <button
            type="button"
            className={`mejorar-prompts__lang-btn${
              cvLang === "en" ? " mejorar-prompts__lang-btn--active" : ""
            }`}
            aria-pressed={cvLang === "en"}
            onClick={() => setCvLang("en")}
          >
            Versión en Inglés (EN)
          </button>
          <button
            type="button"
            className={`mejorar-prompts__lang-btn${
              cvLang === "es" ? " mejorar-prompts__lang-btn--active" : ""
            }`}
            aria-pressed={cvLang === "es"}
            onClick={() => setCvLang("es")}
          >
            Versión en Español (ES)
          </button>
        </div>

        {cvLang === "en" ? (
          <div className="mejorar-prompts__article" lang="en">
            <div>
              <h3>RENÉ RIVAS</h3>
              <p>
                <strong>
                  Senior Frontend Developer | React 19, Next.js 15 &amp;
                  TypeScript
                </strong>
                <br />
                Caracas, Venezuela (UTC-4 / EST Compatible — Open to Remote) •
                +58 424-000-0000 • correo@ejemplo.com
                <br />
                linkedin.com/in/rene-reinaldo-rivas-pachon •
                github.com/reinaldorrivas
              </p>
            </div>

            <hr className="mejorar-prompts__divider" />

            <h3>Professional Summary</h3>
            <p>
              Senior Frontend Developer with 6+ years of experience
              architecting, migrating, and securing scalable web applications
              with React, Next.js, and TypeScript. Proven track record in
              high-compliance corporate banking and U.S. SaaS environments,
              specializing in clean separation between UI and business logic,
              bundle and runtime optimization, OWASP security remediation, and
              automated testing. Experienced collaborating in distributed,
              multicultural teams across US time zones and leveraging structured
              AI-assisted engineering workflows to accelerate delivery without
              sacrificing code quality.
            </p>

            <hr className="mejorar-prompts__divider" />

            <h3>Core Technical Skills</h3>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>Frontend Core:</strong> React 19, Next.js 15 (App
                  Router, Server Components, Server Actions), TypeScript,
                  JavaScript (ES6+), HTML5, CSS3, Responsive &amp; Mobile-First
                  Design
                </p>
              </li>
              <li>
                <p>
                  <strong>State, Forms &amp; Routing:</strong> Zustand, Redux,
                  React Hook Form, Zod, TanStack Router, React Router, Axios
                </p>
              </li>
              <li>
                <p>
                  <strong>UI &amp; Styling:</strong> Tailwind CSS, Shadcn/UI,
                  Material UI, SASS/SCSS, BEM Methodology, Pixel-Accurate Figma
                  Implementation
                </p>
              </li>
              <li>
                <p>
                  <strong>Security, Testing &amp; Performance:</strong> OWASP
                  Remediation, JWE / AES-256-GCM Payload Encryption, Step-Up
                  2FA, Anti-IDOR, Bundle &amp; SSR Optimization, Jest, React
                  Testing Library, Automated Black-Box Suites, Static AST
                  Guards, SonarQube
                </p>
              </li>
              <li>
                <p>
                  <strong>DevOps, AI &amp; Workflow:</strong> Git, GitLab/GitHub
                  CI/CD, Docker, Redis, MCP Workflows, AI-Assisted Development
                  (GitHub Copilot, Gemini, Agent Rules/Playbooks), Agile/Scrum,
                  Jira
                </p>
              </li>
            </ul>

            <hr className="mejorar-prompts__divider" />

            <h3>Professional Experience</h3>

            <h4>Banco Exterior — Senior Frontend Developer</h4>
            <p>
              <strong>March 2026 – Present</strong> | Caracas, Venezuela
              (Hybrid)
              <br />
              <em>
                Transitioned from Senior Contractor (via Pranical Technologies,
                Mar–Jun 2026) to Direct Hire (Jul 2026–Present)
              </em>
            </p>
            <p>
              <em>
                Lead frontend architecture, application security remediation,
                and platform performance for a Corporate &amp; Retail Internet
                Banking platform (139+ functional screens, multi-company
                governance, dual-control approvals, payroll/supplier batches,
                and tax payments).
              </em>
            </p>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>Architecture &amp; Delivery Leadership:</strong>{" "}
                  Ranked{" "}
                  <strong>
                    #1 in overall engineering impact and quality (89.1/100
                    audited index)
                  </strong>{" "}
                  across a 17-engineer delivery team; owned the Corporate
                  Sub-User Management lifecycle end-to-end (5-step onboarding
                  wizard, multi-company role/permission matrices, user
                  directory) and standardized a Clean UI + Custom Hooks
                  architecture across{" "}
                  <strong>38+ views (46+ dedicated hooks)</strong>.
                </p>
              </li>
              <li>
                <p>
                  <strong>Application Security &amp; Compliance:</strong> Led
                  frontend/BFF remediation for external penetration testing
                  (OWASP) and SAST findings across{" "}
                  <strong>180+ Server Actions and 40+ API routes</strong>{" "}
                  without disrupting UX—implementing asymmetric JWE payloads,
                  ephemeral AES-256-GCM response encryption, Shell-Only RSC (zero
                  cleartext PII or financial data in Flight payloads),
                  single-use Redis Step-Up 2FA grants, and anti-IDOR ownership
                  checks.
                </p>
              </li>
              <li>
                <p>
                  <strong>Performance &amp; Bundle Engineering:</strong>{" "}
                  Executed 4 optimization waves (eliminating barrel imports,
                  dynamic code-splitting, atomic Zustand selectors, multiplexed
                  Redis SSE streams), cutting emitted JS bundles by{" "}
                  <strong>~24% (-1.77 MB)</strong>, build times by{" "}
                  <strong>~59%</strong>, and heavy route payloads by up to{" "}
                  <strong>60 kB</strong>, while consolidating internal
                  connectors from <strong>149 down to 50</strong>.
                </p>
              </li>
              <li>
                <p>
                  <strong>Automated Quality &amp; CI Guardrails:</strong> Built{" "}
                  <strong>
                    124+ automated black-box test suites (2,700+ passing checks)
                  </strong>{" "}
                  and <strong>4 static AST security guards</strong> in CI,
                  maintaining a <strong>1.1% code revert rate</strong> and
                  resolving <strong>95.6% (129/135)</strong> of assigned Jira
                  issues across parallel release branches.
                </p>
              </li>
              <li>
                <p>
                  <strong>AI-Assisted Engineering Governance:</strong> Designed
                  structured AI agent rules, reusable architecture skills,
                  technical playbooks, and MCP-driven verification workflows
                  (integrating Jira, Figma, and DevTools) to scale safe
                  cross-branch homologation.
                </p>
              </li>
            </ul>

            <h4>
              Teravision Technologies LLC — Intermediate / Semi-Senior Frontend
              Developer
            </h4>
            <p>
              <strong>February 2021 – September 2025</strong> | Caracas,
              Venezuela (Remote — US &amp; International Clients)
            </p>
            <p>
              <em>
                Built, rescued, and modernized production web applications for
                US, European, and international organizations across media
                licensing, fintech, SaaS, and humanitarian sectors.
              </em>
            </p>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>
                    APMMUSIC — U.S. B2B Media Licensing SaaS (React, Next.js,
                    TypeScript, Redux):
                  </strong>{" "}
                  Core frontend engineer across a 4-year tenure (
                  <strong>
                    300+ Jira tickets, 125+ merged PRs, 200+ QA/beta defects
                    resolved
                  </strong>
                  ) spanning a full platform redesign, public beta, and major
                  version launch:
                </p>
                <ul className="mejorar-prompts__subbullets">
                  <li>
                    <p>
                      <em>Projects &amp; Performance:</em> Main frontend
                      contributor to the core Projects area (
                      <strong>140+ tickets</strong>)—building nested
                      sub-projects, Redux state/selectors, a multi-select bulk
                      actions toolbar with unit tests, end-to-end item comments,
                      and keyword validation—while optimizing large projects via
                      on-demand track version loading, backend ordering, and
                      pagination.
                    </p>
                  </li>
                  <li>
                    <p>
                      <em>Collaborative Projects:</em> Built nearly the entire
                      team-collaboration module from scratch, including a
                      two-step member invitation flow, role-based permissions
                      (owner vs. contributor drag-and-drop/move restrictions),
                      comment sidebars, and secure token-based shared links.
                    </p>
                  </li>
                  <li>
                    <p>
                      <em>Downloads, Search &amp; Quality:</em> Built the
                      multi-format/stems download experience with dynamic{" "}
                      <strong>SendGrid</strong> email templates, implemented
                      Recent &amp; Saved Searches, led the
                      JavaScript-to-TypeScript migration of the collaborative
                      module, replaced legacy Formik/Yup forms with custom
                      TypeScript validation, and established a direct QA channel
                      that accelerated defect resolution.
                    </p>
                  </li>
                </ul>
              </li>
              <li>
                <p>
                  <strong>
                    UNHCR / JDoe (<code>NotOnlyMe.org</code> — React):
                  </strong>{" "}
                  Rescued and stabilized a critical humanitarian abuse-reporting
                  platform for UNHCR refugees and staff within a{" "}
                  <strong>6-week turnaround</strong> (recovering 9 months of
                  stalled prior development) without a full rewrite—refactoring
                  unstable modules, standardizing code structure, and delivering
                  full mobile responsiveness, securing a{" "}
                  <strong>6-month contract extension</strong>.
                </p>
              </li>
              <li>
                <p>
                  <strong>
                    Dubsado (React, TanStack Router, TypeScript):
                  </strong>{" "}
                  Contributed to the full-platform migration from legacy
                  AngularJS to React with TanStack Router—migrating
                  client-facing portals, custom contracts, and scheduling/email
                  workflows, replacing legacy date dependencies with Luxon, and
                  building reusable custom hooks to preserve complex business
                  logic.
                </p>
              </li>
              <li>
                <p>
                  <strong>TechInsights (Angular 2+, SonarQube):</strong>{" "}
                  Integrated and migrated frontend suites from multiple acquired
                  companies into TechInsights&apos; unified Angular platform
                  across distributed multicultural teams (US, Canada, Europe,
                  LATAM, India), enforcing strict SonarQube code quality gates.
                </p>
              </li>
              <li>
                <p>
                  <strong>
                    Client &amp; Internal Platforms (
                    <code>PrimaryBid</code>, <code>CreatorSpace</code>,{" "}
                    <code>You Click and Train</code>, <code>RAMS</code>):
                  </strong>{" "}
                  Delivered responsive Vue.js/Nuxt.js modules and API
                  integrations for external client platforms (
                  <em>PrimaryBid</em>, <em>CreatorSpace</em>); defined Next.js
                  App Router directory structures, SSR patterns, and Shadcn/UI
                  workflows for internal product <em>You Click and Train</em>{" "}
                  (AI-assisted sports coaching platform); and built{" "}
                  <em>RAMS</em> (internal automated talent allocation system
                  matching bench engineers to client tech stacks).
                </p>
              </li>
            </ul>

            <h4>VEInteligente (Venezuela Inteligente) — Frontend Web Developer</h4>
            <p>
              <strong>August 2020 – January 2021</strong> | Caracas, Venezuela
            </p>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  Built responsive frontend interfaces and modular templates
                  using JavaScript (ES6+), HTML5, CSS3, jQuery, and Django for
                  civic-tech platforms including <em>VEsin Filtros</em>,
                  recommending frontend libraries to improve maintainability.
                </p>
              </li>
            </ul>

            <h4>Ubicutus Apps — Frontend Web Developer</h4>
            <p>
              <strong>October 2019 – August 2020</strong> | Caracas, Venezuela
            </p>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  Implemented frontend modules using Angular 2+ for internal
                  operational platforms (<em>Ticking / TGI</em>), partnering
                  closely with UI/UX designers and backend engineers to ship
                  production features.
                </p>
              </li>
            </ul>

            <hr className="mejorar-prompts__divider" />

            <h3>Continuous Education &amp; Certifications</h3>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>
                    Responsible Vibe Coding &amp; AI-Assisted Engineering
                  </strong>{" "}
                  — Fernando Herrera <em>(In Progress, 2026)</em>
                </p>
              </li>
              <li>
                <p>
                  <strong>TypeScript: Complete Guide &amp; Handbook</strong> |{" "}
                  <strong>Modern JavaScript &amp; JS Internals (ES5/ES6+)</strong>{" "}
                  — Fernando Herrera
                </p>
              </li>
              <li>
                <p>
                  <strong>React: From Zero to Expert</strong> |{" "}
                  <strong>SOLID Principles &amp; Clean Code</strong> |{" "}
                  <strong>Software Design Patterns</strong> — Fernando Herrera
                </p>
              </li>
              <li>
                <p>
                  <strong>EF SET English Certificate — B2 Upper Intermediate</strong>{" "}
                  <em>(Professional Working Proficiency)</em>
                </p>
              </li>
            </ul>

            <hr className="mejorar-prompts__divider" />

            <h3>Languages &amp; References</h3>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>Languages:</strong> Spanish (Native) • English (B2
                  Upper Intermediate)
                </p>
              </li>
              <li>
                <p>
                  <strong>References:</strong> Backed by 4 signed letters of
                  recommendation from Project Managers and Tech Leads at
                  Teravision Technologies (available upon request).
                </p>
              </li>
            </ul>
          </div>
        ) : (
          <div className="mejorar-prompts__article" lang="es">
            <div>
              <h3>RENÉ RIVAS</h3>
              <p>
                <strong>
                  Desarrollador Frontend Senior | React 19, Next.js 15 y
                  TypeScript
                </strong>
                <br />
                Caracas, Venezuela (UTC-4 / Compatible con horario EST —
                Disponible Remoto) • +58 424-000-0000 • correo@ejemplo.com
                <br />
                linkedin.com/in/rene-reinaldo-rivas-pachon •
                github.com/reinaldorrivas
              </p>
            </div>

            <hr className="mejorar-prompts__divider" />

            <h3>Perfil Profesional</h3>
            <p>
              Desarrollador Frontend Senior con más de 6 años de experiencia
              diseñando, migrando y blindando aplicaciones web escalables con
              React, Next.js y TypeScript. Trayectoria comprobada en banca por
              internet corporativa de alta criticidad y plataformas SaaS de EE.
              UU., especializado en separación limpia entre interfaz y lógica de
              negocio, optimización de rendimiento y bundles, remediación de
              seguridad (OWASP) y pruebas automatizadas. Experiencia colaborando
              en equipos distribuidos y multiculturales bajo zona horaria
              americana, aplicando flujos estructurados de ingeniería asistida
              por IA para acelerar entregas sin comprometer la calidad del
              código.
            </p>

            <hr className="mejorar-prompts__divider" />

            <h3>Habilidades Técnicas Principales</h3>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>Frontend Core:</strong> React 19, Next.js 15 (App
                  Router, Server Components, Server Actions), TypeScript,
                  JavaScript (ES6+), HTML5, CSS3, Diseño Responsive y
                  Mobile-First
                </p>
              </li>
              <li>
                <p>
                  <strong>Estado, Formularios y Enrutamiento:</strong> Zustand,
                  Redux, React Hook Form, Zod, TanStack Router, React Router,
                  Axios
                </p>
              </li>
              <li>
                <p>
                  <strong>UI y Estilos:</strong> Tailwind CSS, Shadcn/UI,
                  Material UI, SASS/SCSS, Metodología BEM, Implementación fiel
                  desde Figma
                </p>
              </li>
              <li>
                <p>
                  <strong>Seguridad, Testing y Rendimiento:</strong> Remediación
                  OWASP, Cifrado de Payloads JWE / AES-256-GCM, Step-Up 2FA,
                  Controles Anti-IDOR, Optimización de Bundles y SSR, Jest,
                  React Testing Library, Suites Black-Box Automatizadas, Guardas
                  Estáticas AST, SonarQube
                </p>
              </li>
              <li>
                <p>
                  <strong>DevOps, IA y Metodologías:</strong> Git, GitLab/GitHub
                  CI/CD, Docker, Redis, Flujos MCP, Ingeniería Asistida por IA
                  (GitHub Copilot, Gemini, Reglas/Playbooks de Agentes),
                  Agile/Scrum, Jira
                </p>
              </li>
            </ul>

            <hr className="mejorar-prompts__divider" />

            <h3>Experiencia Profesional</h3>

            <h4>Banco Exterior — Desarrollador Frontend Senior</h4>
            <p>
              <strong>Marzo 2026 – Presente</strong> | Caracas, Venezuela
              (Híbrido)
              <br />
              <em>
                Transición de Contractor Senior (vía Pranical Technologies,
                Mar–Jun 2026) a Contratación Directa (Jul 2026–Presente)
              </em>
            </p>
            <p>
              <em>
                Liderazgo de arquitectura frontend, remediación de seguridad
                aplicativa y optimización de rendimiento para plataforma de
                Banca por Internet Corporativa y Personas (139+ pantallas
                funcionales, gobierno multi-empresa, aprobaciones mancomunadas,
                pagos masivos de nómina/proveedores e impuestos).
              </em>
            </p>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>Liderazgo Técnico y Arquitectura:</strong> Posicionado{" "}
                  <strong>
                    #1 en impacto y calidad de ingeniería (índice auditado
                    89,1/100)
                  </strong>{" "}
                  dentro de un equipo de 17 especialistas; lideré de principio a
                  fin el módulo de Administración de Subusuarios Corporativos
                  (asistente de creación en 5 pasos, matrices de permisos
                  multi-empresa, directorio) y estandaricé la arquitectura Clean
                  UI + Custom Hooks en{" "}
                  <strong>más de 38 vistas (46+ hooks dedicados)</strong>.
                </p>
              </li>
              <li>
                <p>
                  <strong>Seguridad Aplicativa y Cumplimiento:</strong> Lideré
                  la remediación frontend/BFF frente a hallazgos de pentesting
                  externo (OWASP) y análisis SAST en{" "}
                  <strong>180+ Server Actions y 40+ rutas API</strong> sin
                  interrumpir la experiencia de usuario—implementando peticiones
                  asimétricas JWE, cifrado efímero AES-256-GCM por respuesta,
                  Shell-Only RSC (cero datos financieros o PII en texto claro en
                  payloads Flight), autorizaciones Step-Up 2FA de un solo uso en
                  Redis y validaciones anti-IDOR.
                </p>
              </li>
              <li>
                <p>
                  <strong>Ingeniería de Rendimiento y Bundles:</strong> Ejecuté
                  4 olas de optimización (eliminación de barrel imports,
                  code-splitting dinámico, selectores atómicos en Zustand,
                  streams SSE multiplexados en Redis), reduciendo el peso de los
                  bundles JS en <strong>~24% (-1,77 MB)</strong>, los tiempos de
                  compilación en <strong>~59%</strong> y el payload de rutas
                  pesadas hasta en <strong>60 kB</strong>, además de depurar
                  conectores internos de <strong>149 a 50</strong>.
                </p>
              </li>
              <li>
                <p>
                  <strong>Calidad Automatizada y Guardas CI:</strong> Construí{" "}
                  <strong>
                    124+ suites de pruebas automatizadas black-box (2.700+
                    chequeos exitosos)
                  </strong>{" "}
                  y <strong>4 guardas estáticas AST de seguridad</strong> en CI,
                  manteniendo una tasa de reversión de código de apenas{" "}
                  <strong>1,1%</strong> y resolviendo el{" "}
                  <strong>95,6% (129/135)</strong> de las incidencias asignadas
                  en Jira entre ramas paralelas.
                </p>
              </li>
              <li>
                <p>
                  <strong>Ingeniería Asistida por IA:</strong> Diseñé reglas
                  estructuradas para agentes de IA, habilidades reutilizables de
                  arquitectura, playbooks técnicos y flujos de verificación
                  mediante MCP (integrando Jira, Figma y DevTools) para escalar
                  la homologación segura de código entre ramas.
                </p>
              </li>
            </ul>

            <h4>
              Teravision Technologies LLC — Desarrollador Frontend Semi-Senior /
              Intermediate
            </h4>
            <p>
              <strong>Febrero 2021 – Septiembre 2025</strong> | Caracas,
              Venezuela (Remoto — Clientes de EE. UU. e Internacionales)
            </p>
            <p>
              <em>
                Desarrollo, rescate y modernización de aplicaciones web en
                producción para empresas de EE. UU., Europa e internacionales en
                los sectores de licenciamiento multimedia, fintech, SaaS y
                humanitario.
              </em>
            </p>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>
                    APMMUSIC — Plataforma SaaS B2B de Licenciamiento Musical de
                    EE. UU. (React, Next.js, TypeScript, Redux):
                  </strong>{" "}
                  Desarrollador frontend principal durante 4 años (
                  <strong>
                    300+ tickets de Jira, 125+ PRs integrados, 200+ defectos de
                    QA/beta resueltos
                  </strong>
                  ) abarcando el rediseño integral de la plataforma, beta
                  pública y lanzamiento de versión mayor:
                </p>
                <ul className="mejorar-prompts__subbullets">
                  <li>
                    <p>
                      <em>Proyectos y Rendimiento:</em> Contribuidor principal
                      del área core de Proyectos (<strong>140+ tickets</strong>
                      )—desarrollando subproyectos anidados, estado/selectores en
                      Redux, barra de acciones masivas multi-selección con
                      pruebas unitarias, comentarios por ítem y validación de
                      palabras clave—optimizando proyectos grandes mediante
                      carga bajo demanda de versiones de pistas, ordenamiento en
                      backend y paginación.
                    </p>
                  </li>
                  <li>
                    <p>
                      <em>Proyectos Colaborativos:</em> Construí prácticamente
                      todo el frontend de colaboración en equipo desde cero,
                      incluyendo flujo de invitación en dos pasos, permisos por
                      rol (restricciones de drag-and-drop y movimiento entre
                      propietario y colaborador), barra lateral de comentarios y
                      acceso compartido mediante enlaces seguros con token.
                    </p>
                  </li>
                  <li>
                    <p>
                      <em>Descargas, Búsqueda y Calidad:</em> Desarrollé el
                      flujo de descargas (formatos y stems) con plantillas
                      dinámicas en <strong>SendGrid</strong>, implementé
                      Búsquedas Recientes y Guardadas, lideré la migración de
                      JavaScript a TypeScript del módulo colaborativo, sustituí
                      formularios heredados (Formik/Yup) por validaciones
                      custom en TypeScript y creé un canal directo con QA que
                      agilizó el cierre de incidencias.
                    </p>
                  </li>
                </ul>
              </li>
              <li>
                <p>
                  <strong>
                    UNHCR / JDoe (<code>NotOnlyMe.org</code> — React):
                  </strong>{" "}
                  Rescaté y estabilicé en <strong>6 semanas</strong> una
                  plataforma crítica de denuncias de abuso para refugiados y
                  personal de ACNUR (recuperando 9 meses de desarrollo previo
                  estancado) sin reescribir desde cero—refactorizando módulos
                  inestables, homologando el código e implementando diseño
                  responsive completo, lo que aseguró una{" "}
                  <strong>extensión de contrato de 6 meses</strong>.
                </p>
              </li>
              <li>
                <p>
                  <strong>Dubsado (React, TanStack Router, TypeScript):</strong>{" "}
                  Participé en la migración integral de AngularJS a React con
                  TanStack Router—migrando portales públicos de clientes,
                  contratos personalizados y flujos de agenda/envío de correos,
                  sustituyendo librerías heredadas de fechas por Luxon y creando
                  custom hooks reutilizables para preservar reglas de negocio
                  complejas.
                </p>
              </li>
              <li>
                <p>
                  <strong>TechInsights (Angular 2+, SonarQube):</strong> Integré
                  y migré suites frontend de múltiples empresas adquiridas hacia
                  la plataforma unificada en Angular de TechInsights trabajando
                  con equipos multiculturales distribuidos (EE. UU., Canadá,
                  Europa, LATAM e India), bajo estándares estrictos de calidad
                  en SonarQube.
                </p>
              </li>
              <li>
                <p>
                  <strong>
                    Proyectos Externos e Internos (
                    <code>PrimaryBid</code>, <code>CreatorSpace</code>,{" "}
                    <code>You Click and Train</code>, <code>RAMS</code>):
                  </strong>{" "}
                  Desarrollé módulos responsive e integraciones API en
                  Vue.js/Nuxt.js para clientes externos (<em>PrimaryBid</em>,{" "}
                  <em>CreatorSpace</em>); definí la estructura de directorios,
                  patrones SSR en Next.js App Router y bloques Shadcn/UI para el
                  producto interno <em>You Click and Train</em> (gestor
                  deportivo construido con flujos asistidos por IA); y desarrollé{" "}
                  <em>RAMS</em> (sistema interno de asignación automatizada de
                  talento según stack para reemplazar hojas de cálculo).
                </p>
              </li>
            </ul>

            <h4>
              VEInteligente (Venezuela Inteligente) — Desarrollador Web Frontend
            </h4>
            <p>
              <strong>Agosto 2020 – Enero 2021</strong> | Caracas, Venezuela
            </p>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  Desarrollé interfaces web responsive y plantillas modulares con
                  JavaScript (ES6+), HTML5, CSS3, jQuery y Django para
                  plataformas cívicas como <em>VEsin Filtros</em>, recomendando
                  librerías frontend para mejorar la mantenibilidad.
                </p>
              </li>
            </ul>

            <h4>Ubicutus Apps — Desarrollador Web Frontend</h4>
            <p>
              <strong>Octubre 2019 – Agosto 2020</strong> | Caracas, Venezuela
            </p>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  Implementé módulos frontend en Angular 2+ para plataformas
                  operativas internas (<em>Ticking / TGI</em>), colaborando
                  directamente con diseñadores UI/UX y desarrolladores backend.
                </p>
              </li>
            </ul>

            <hr className="mejorar-prompts__divider" />

            <h3>Formación Continua y Certificaciones</h3>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>
                    Vibe Coding Responsable e Ingeniería Asistida por IA
                  </strong>{" "}
                  — Fernando Herrera <em>(En curso, 2026)</em>
                </p>
              </li>
              <li>
                <p>
                  <strong>TypeScript: Tu completa guía y manual de mano</strong>{" "}
                  |{" "}
                  <strong>
                    JavaScript Moderno y JS de cero hasta los detalles
                    (ES5/ES6+)
                  </strong>{" "}
                  — Fernando Herrera
                </p>
              </li>
              <li>
                <p>
                  <strong>React de Cero a Experto</strong> |{" "}
                  <strong>Principios SOLID y Clean Code</strong> |{" "}
                  <strong>Patrones de Diseño</strong> — Fernando Herrera
                </p>
              </li>
              <li>
                <p>
                  <strong>
                    Certificado de Inglés EF SET — B2 Upper Intermediate
                  </strong>{" "}
                  <em>(Competencia profesional de trabajo)</em>
                </p>
              </li>
            </ul>

            <hr className="mejorar-prompts__divider" />

            <h3>Idiomas y Referencias</h3>
            <ul className="mejorar-prompts__bullets">
              <li>
                <p>
                  <strong>Idiomas:</strong> Español (Nativo) • Inglés (B2 Upper
                  Intermediate)
                </p>
              </li>
              <li>
                <p>
                  <strong>Referencias:</strong> Respaldado por 4 cartas de
                  recomendación firmadas por Project Managers y Líderes Técnicos
                  de Teravision Technologies (disponibles a solicitud).
                </p>
              </li>
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
