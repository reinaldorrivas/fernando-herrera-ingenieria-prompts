import { useState } from "react";
import {
  COMPARATIVA_MARKDOWN,
  COMPARATIVA_PERSONALIZADA_MARKDOWN,
} from "./comparativaMarkdown";
import "./FormatosSalida.css";

export function FormatosSalida() {
  const [initialView, setInitialView] = useState<"rendered" | "markdown">(
    "rendered",
  );
  const [finalView, setFinalView] = useState<"rendered" | "markdown">(
    "rendered",
  );

  return (
    <article className="formatos-salida">
      <header className="formatos-salida__header">
        <h1>Formatos de salida</h1>
        <p className="formatos-salida__intro">
          Aplicación de los cinco elementos clave del prompt (para qué, para
          quién, contexto, restricciones y formato de salida) para generar una
          comparativa técnica en PDF y Markdown, refinada luego con preguntas
          pertinentes hacia una comparativa personalizada a tres bandas.
        </p>

        <ul
          className="formatos-salida__pillars"
          aria-label="Elementos aplicados en el prompt"
        >
          <li>Para qué</li>
          <li>Para quién</li>
          <li>Contexto</li>
          <li>Restricciones</li>
          <li>Formato de salida</li>
        </ul>
      </header>

      <div className="formatos-salida__sections">
        <section className="formatos-salida__card">
          <h2>1. Prompt estructurado inicial (salida en PDF):</h2>

          <div className="formatos-salida__prompt-box">
            <p>
              Necesito una tabla comparativa de un Iphone 18 pro max vs un
              Samsung A57 2026
            </p>
            <p>Para mí es la información.</p>
            <p>
              Contexto, me metí en una rifa del Iphone y tengo el A57, quiero
              saber las diferencias (Pros, contras), toma en cuenta la
              diferencia de plataformas de SO&#125;.
            </p>
            <p>
              Restricciones, que seas extremadamente técnico, quiero analogías y
              un contenido que pueda leer cómodamente, por ahora comencemos con
              una tabla comparativa.
            </p>
            <p>
              Salida, un PDF bonito, que respete los espacios, rellenos y sea
              fácil de leer.
            </p>
          </div>
        </section>

        <section className="formatos-salida__card">
          <h2>
            2. Primera entrega (PDF → Markdown) — Comparativa genérica:
          </h2>

          <div className="formatos-salida__turns">
            <div className="formatos-salida__turn">
              <span className="formatos-salida__turn-tag">
                IA — generación en PDF
              </span>

              <p>
                Voy a preparar un documento comparativo técnico entre el iPhone
                18 Pro Max y el Samsung Galaxy A57 5G (2026), diseñado para una
                lectura cómoda y bien estructurada. Incluirá una tabla
                comparativa detallada a nivel de arquitectura y hardware,
                analogías técnicas para traducir las especificaciones al uso
                real, un análisis de las diferencias entre sus sistemas
                operativos (iOS 27 vs. Android 16 con One UI 8.5) y el balance
                de pros y contras pensando en tu contexto de la rifa.
              </p>

              <p className="formatos-salida__artifact-badge">
                PDF generado: Comparativa Técnica — iPhone 18 Pro Max vs.
                Samsung Galaxy A57 5G (2026) · 3 páginas
              </p>

              <p>
                He generado el documento comparativo con la tabla técnica
                detallada, las analogías para cada subsistema, el análisis de
                plataformas (iOS 27 frente a Android 16 / One UI 8.5) y el
                balance de pros y contras. Si quieres que en una siguiente etapa
                profundicemos en algún apartado específico —por ejemplo, cámara
                profesional, migración de datos desde Android a iOS o
                benchmarks— dime y lo ampliamos.
              </p>
            </div>

            <div className="formatos-salida__turn formatos-salida__turn--user">
              <span className="formatos-salida__turn-tag">Mi seguimiento</span>

              <p>Ahora dámelo en formato MD.</p>
            </div>

            <div className="formatos-salida__turn">
              <span className="formatos-salida__turn-tag">
                IA — conversión a Markdown
              </span>

              <p>
                Voy a generar la versión en formato Markdown de la comparativa
                técnica entre el iPhone 18 Pro Max y el Samsung Galaxy A57 5G
                (2026), manteniendo toda la estructura, las analogías y el
                análisis de plataformas.
              </p>

              <p>
                Listo, ya tienes el archivo en formato Markdown (
                <code>comparativa_iphone18promax_vs_a57.md</code>) listo para
                copiar, editar o usar en herramientas como Obsidian o Notion.
                ¿Te gustaría agregar alguna sección adicional?
              </p>
            </div>
          </div>

          <details className="formatos-salida__details">
            <summary className="formatos-salida__summary">
              Ver primera versión (comparativa genérica: iPhone 18 Pro Max vs.
              Galaxy A57 5G)
            </summary>

            <div className="formatos-salida__details-body">
              <div
                className="formatos-salida__format-switch"
                role="group"
                aria-label="Formato de visualización inicial"
              >
                <button
                  type="button"
                  className={`formatos-salida__format-btn${
                    initialView === "rendered"
                      ? " formatos-salida__format-btn--active"
                      : ""
                  }`}
                  aria-pressed={initialView === "rendered"}
                  onClick={() => setInitialView("rendered")}
                >
                  Vista renderizada (PDF / Web)
                </button>
                <button
                  type="button"
                  className={`formatos-salida__format-btn${
                    initialView === "markdown"
                      ? " formatos-salida__format-btn--active"
                      : ""
                  }`}
                  aria-pressed={initialView === "markdown"}
                  onClick={() => setInitialView("markdown")}
                >
                  Código Markdown (.md)
                </button>
              </div>

              {initialView === "rendered" ? (
                <div className="formatos-salida__article">
                  <p className="formatos-salida__eyebrow">
                    ANÁLISIS TÉCNICO DE HARDWARE Y PLATAFORMAS · 2026
                  </p>
                  <h3>iPhone 18 Pro Max vs. Samsung Galaxy A57 5G (2026)</h3>
                  <p className="formatos-salida__subtitle">
                    <em>
                      Comparativa de arquitectura, silicio, óptica, conectividad
                      y sistemas operativos (iOS 27 frente a Android 16 / One UI
                      8.5) para evaluar el salto real desde la gama media-alta
                      hacia un buque insignia.
                    </em>
                  </p>
                  <p>
                    El contraste entre el{" "}
                    <strong>Samsung Galaxy A57 5G</strong> (lanzado en abril de
                    2026) y el <strong>iPhone 18 Pro Max</strong> (septiembre de
                    2026) no es simplemente una diferencia de marca, sino un
                    salto de categoría completa: de un chasis equilibrado de
                    gama media-alta a una estación de cómputo y óptica
                    profesional de bolsillo. La tabla siguiente desglosa cada
                    subsistema crítico junto con una analogía práctica para
                    dimensionar la brecha técnica.
                  </p>

                  <hr className="formatos-salida__divider" />

                  <h4>1. Tabla Comparativa Técnica y Analogías</h4>

                  <div
                    tabIndex={0}
                    role="region"
                    aria-labelledby="comparativa-table-caption"
                    className="formatos-salida__table-wrapper"
                  >
                    <table className="formatos-salida__table">
                      <caption
                        id="comparativa-table-caption"
                        className="formatos-salida__caption"
                      >
                        Comparativa técnica por subsistema entre iPhone 18 Pro
                        Max (2026) y Samsung Galaxy A57 5G (2026)
                      </caption>
                      <thead>
                        <tr>
                          <th scope="col">Subsistema y Analogía</th>
                          <th scope="col">iPhone 18 Pro Max (2026)</th>
                          <th scope="col">Samsung Galaxy A57 5G (2026)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">
                            <strong>SoC, Litografía y Disipación</strong>
                            <span className="formatos-salida__analogy">
                              Motor de Fórmula 1 biturbo vs. sedán turbo moderno
                              y eficiente.
                            </span>
                          </th>
                          <td>
                            <strong>Apple A20 Pro (2 nm)</strong>. CPU 6 núcleos
                            (2 supernúcleos + 4 eficiencia). GPU 7 núcleos con
                            aceleradores neuronales y <em>Ray Tracing</em> por
                            hardware. Dual Neural Engine (32 núcleos totales).
                            Disipación por cámara de vapor.
                          </td>
                          <td>
                            <strong>Samsung Exynos 1680</strong>. Arquitectura
                            de gama media-alta optimizada para eficiencia
                            energética sostenida y multitarea cotidiana. Cámara
                            de vapor un 13% más grande respecto a la generación
                            previa.
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            <strong>Memoria RAM y Almacenamiento</strong>
                            <span className="formatos-salida__analogy">
                              Mesa de trabajo con archivador industrial NVMe vs.
                              escritorio amplio estándar.
                            </span>
                          </th>
                          <td>
                            <strong>12 GB LPDDR5X</strong> con gestión
                            determinística de memoria. Almacenamiento{" "}
                            <strong>NVMe</strong> de 256 GB, 512 GB, 1 TB o 2 TB
                            (sin ranura microSD). Ancho de banda optimizado para
                            grabación de video crudo.
                          </td>
                          <td>
                            <strong>8 GB o 12 GB LPDDR5X</strong>.
                            Almacenamiento interno de 128 GB, 256 GB o 512 GB.
                            Pensado para retener múltiples apps en segundo plano
                            bajo la máquina virtual de Android.
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            <strong>Pantalla y Óptica de Panel</strong>
                            <span className="formatos-salida__analogy">
                              Monitor de referencia HDR de estudio vs. televisor
                              OLED doméstico muy nítido.
                            </span>
                          </th>
                          <td>
                            <strong>6.9&quot; LTPO Super Retina XDR OLED</strong>{" "}
                            (2868 × 1320 px, ~460 ppi). ProMotion adaptativo
                            (1–120 Hz), Always-On real. Pico de{" "}
                            <strong>3,000 nits</strong> en exteriores (1,600
                            nits HDR), Dolby Vision y Ceramic Shield 2
                            antirreflejo.
                          </td>
                          <td>
                            <strong>6.7&quot; Super AMOLED+</strong> (1080 ×
                            2340 px, FHD+). Tasa de refresco de 120 Hz (sin
                            modulación LTPO continua hasta 1 Hz). Colores vivos
                            y buen contraste para consumo multimedia diario.
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            <strong>Cámaras Traseras y Video</strong>
                            <span className="formatos-salida__analogy">
                              Cámara DSLR con lentes intercambiables y diafragma
                              físico vs. cámara compacta versátil.
                            </span>
                          </th>
                          <td>
                            <strong>Triple Pro Fusion de 48 MP</strong>:
                            Principal con{" "}
                            <strong>
                              apertura variable mecánica (f/1.48–f/4.0)
                            </strong>{" "}
                            y OIS por desplazamiento de sensor (2.ª gen); Ultra
                            Gran Angular 48 MP (120°); Teleobjetivo Tetraprisma
                            48 MP (4x óptico / 8x calidad óptica, OIS 3D) +{" "}
                            <strong>LiDAR</strong>. Video 4K@120fps Dolby
                            Vision, ProRes RAW y Apple Log 2.
                          </td>
                          <td>
                            Principal <strong>50 MP (f/1.8) con OIS</strong>;
                            Ultra Gran Angular 12 MP (f/2.2, 123°); Macro 5 MP
                            (f/2.4). Sin teleobjetivo óptico (zoom digital hasta
                            10x). Video hasta 4K@30fps y 1080p@60fps con
                            estabilización electrónica por giroscopio (gyro-EIS).
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            <strong>Cámara Frontal y Biometría</strong>
                            <span className="formatos-salida__analogy">
                              Escáner topográfico 3D infrarrojo vs.
                              reconocimiento óptico tradicional.
                            </span>
                          </th>
                          <td>
                            <strong>18 MP (f/1.9)</strong> con sensor cuadrado y
                            autoenfoque. Video 4K. Seguridad mediante{" "}
                            <strong>Face ID 3D</strong> (proyector de puntos
                            infrarrojos, inmune a la oscuridad).
                          </td>
                          <td>
                            <strong>12 MP (f/2.2)</strong>, foco fijo, con Super
                            HDR y mejoras de ISP nocturno. Seguridad mediante
                            lector de huellas dactilares y desbloqueo facial 2D.
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            <strong>Batería y Sistema de Carga</strong>
                            <span className="formatos-salida__analogy">
                              Tanque de gran autonomía con recarga rápida y
                              magnética vs. tanque eficiente solo por cable.
                            </span>
                          </th>
                          <td>
                            <strong>5,567 mAh típicos</strong> (hasta 40 h de
                            video en streaming). Carga rápida por cable: 50% en
                            ~15 min (con adaptador de 60 W+).{" "}
                            <strong>
                              Carga inalámbrica MagSafe / Qi2 de 25 W
                            </strong>
                            .
                          </td>
                          <td>
                            <strong>5,000 mAh típicos</strong> (hasta 29 h de
                            video; hasta 2 días de uso moderado). Carga rápida
                            por cable de <strong>45 W</strong> (50% en ~25 min).
                            Sin carga inalámbrica.
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            <strong>Conectividad, Módem y Puerto</strong>
                            <span className="formatos-salida__analogy">
                              Autopista de fibra óptica directa vs. carretera
                              pavimentada de dos carriles.
                            </span>
                          </th>
                          <td>
                            Módem <strong>Apple C2</strong> (5G) y chip
                            inalámbrico <strong>Apple N1</strong>: Wi-Fi 7
                            tri-banda (802.11be), Bluetooth 6.0 y Thread. Puerto{" "}
                            <strong>USB-C 3.2 Gen 2</strong> (alta velocidad y
                            salida de video DisplayPort).
                          </td>
                          <td>
                            5G Dual SIM (Nano-SIM + eSIM),{" "}
                            <strong>Wi-Fi 6E</strong> tri-banda (802.11ax),
                            Quick Share. Puerto USB-C estándar (transferencia de
                            datos de velocidad básica, sin salida de video
                            nativa).
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            <strong>Ergonomía y Resistencia</strong>
                            <span className="formatos-salida__analogy">
                              Herramienta blindada y densa vs. dispositivo ágil
                              y ligero en el bolsillo.
                            </span>
                          </th>
                          <td>
                            Chasis unibody de aluminio y Ceramic Shield.{" "}
                            <strong>249 gramos</strong>, 8.75 mm de grosor.
                            Certificación <strong>IP68</strong> (inmersión hasta
                            6 m por 30 min).
                          </td>
                          <td>
                            Diseño estilizado y sumamente manejable:{" "}
                            <strong>179 gramos</strong> (70 g más ligero).
                            Certificación <strong>IP68 / IP69</strong>{" "}
                            (resistente a inmersión y chorros de agua a alta
                            presión).
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            <strong>SO, IA Local y Soporte</strong>
                            <span className="formatos-salida__analogy">
                              Edificio inteligente cerrado con domótica
                              propietaria vs. casa modular personalizable.
                            </span>
                          </th>
                          <td>
                            <strong>iOS 27</strong> + Apple Intelligence y Siri AI
                            (procesamiento híbrido con énfasis en inferencia
                            local en el Dual Neural Engine).
                          </td>
                          <td>
                            <strong>Android 16 con One UI 8.5</strong> + Galaxy
                            AI (Photo Assist). Compromiso oficial de{" "}
                            <strong>6 actualizaciones mayores</strong> de
                            Android.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <hr className="formatos-salida__divider" />

                  <h4>
                    2. Diferencias de Plataforma: iOS 27 vs. Android 16 (One UI
                    8.5)
                  </h4>

                  <p>
                    Más allá del silicio, cambiar de Samsung a Apple implica
                    cambiar de filosofía operativa. A nivel de ingeniería de
                    software, estas son las diferencias que notarás en el día a
                    día:
                  </p>

                  <ul className="formatos-salida__bullets">
                    <li>
                      <p>
                        <strong>Gestión de memoria y ejecución:</strong> iOS 27
                        utiliza compilación nativa estricta y{" "}
                        <em>Automatic Reference Counting</em> (ARC), lo que
                        permite que 12 GB de RAM rindan con latencias mínimas y
                        sin recolección de basura (<em>garbage collection</em>)
                        agresiva. Android 16 ejecuta apps sobre ART (
                        <em>Android Runtime</em>), ofreciendo multitarea real en
                        segundo plano (como descargas pesadas o procesos
                        persistentes) que iOS suele suspender para ahorrar
                        batería.
                        <br />
                        <em>
                          Analogía: iOS es un chef que congela los platos que no
                          estás comiendo ahora mismo para mantener la cocina
                          impecable; Android mantiene varias hornillas encendidas
                          a la vez.
                        </em>
                      </p>
                    </li>
                    <li>
                      <p>
                        <strong>
                          Sistema de archivos y libertad de software:
                        </strong>{" "}
                        En tu Galaxy A57 con One UI 8.5 tienes acceso directo al
                        árbol de carpetas, instalación libre de archivos APK (
                        <em>sideloading</em>), emuladores y personalización
                        profunda de la interfaz. En iOS 27 el sistema opera bajo
                        un modelo de <em>sandboxing</em> estricto: cada app vive
                        en su propia caja aislada. Esto eleva la seguridad y la
                        consistencia visual, pero restringe flujos de trabajo
                        fuera de la App Store.
                      </p>
                    </li>
                    <li>
                      <p>
                        <strong>
                          Integración de ecosistema y periféricos:
                        </strong>{" "}
                        Si usas Windows y accesorios estándar, Android se
                        comporta como una unidad USB universal (protocolo MTP) y
                        Quick Share facilita el envío de archivos. El iPhone 18
                        Pro Max brilla al máximo dentro del ecosistema Apple
                        (Mac, iPad, AirPods, Apple Watch), aunque su puerto
                        USB-C 3.2 Gen 2 permite conectar discos SSD externos
                        directamente para transferir video o archivos pesados a
                        velocidades de gigabits.
                      </p>
                    </li>
                  </ul>

                  <hr className="formatos-salida__divider" />

                  <h4>3. Balance para la Rifa: Pros y Contras del Salto</h4>

                  <p>
                    Si ganas el iPhone 18 Pro Max teniendo actualmente un Galaxy
                    A57 5G, este es el balance técnico real de conservarlo
                    frente a tu equipo actual:
                  </p>

                  <h5>Pros de dar el salto al iPhone 18 Pro Max</h5>
                  <ul className="formatos-salida__bullets">
                    <li>
                      <p>
                        <strong>Brecha masiva en fotografía y video:</strong>{" "}
                        Pasas de un sensor principal sólido sin zoom óptico a un
                        sistema profesional con apertura variable mecánica,
                        teleobjetivo 4x/8x, sensor LiDAR y grabación 4K a 120
                        fps en formato logarítmico o ProRes.
                      </p>
                    </li>
                    <li>
                      <p>
                        <strong>Potencia de cómputo y longevidad:</strong> El
                        chip A20 Pro en 2 nm con Dual Neural Engine y GPU con
                        trazado de rayos ofrece un margen de rendimiento que
                        tardará años en sentirse obsoleto, tanto en juegos
                        exigentes como en tareas de IA local.
                      </p>
                    </li>
                    <li>
                      <p>
                        <strong>
                          Pantalla, conectividad y carga inalámbrica:
                        </strong>{" "}
                        Ganas el panel LTPO de 3,000 nits (legibilidad superior
                        bajo el sol), Wi-Fi 7, Bluetooth 6.0, puerto USB-C de
                        alta velocidad con salida de video y ecosistema
                        magnético MagSafe/Qi2.
                      </p>
                    </li>
                    <li>
                      <p>
                        <strong>Valor de reventa:</strong> Financieramente, un
                        buque insignia Pro Max de 2026 retiene un valor de
                        mercado muy superior al de un gama media-alta, lo que te
                        da una ventaja patrimonial inmediata si decides venderlo
                        o conservarlo.
                      </p>
                    </li>
                  </ul>

                  <h5>Contras y fricciones a considerar</h5>
                  <ul className="formatos-salida__bullets">
                    <li>
                      <p>
                        <strong>Peso y ergonomía:</strong> El salto de{" "}
                        <strong>179 g a 249 g</strong> es muy perceptible en la
                        mano y en el bolsillo. El A57 5G es considerablemente
                        más cómodo para uso prolongado con una sola mano.
                      </p>
                    </li>
                    <li>
                      <p>
                        <strong>Curva de adaptación de plataforma:</strong>{" "}
                        Perderás el gesto universal de retroceso de Android, la
                        libertad del sistema de archivos abierto, las apps fuera
                        de tienda y la integración nativa con servicios o
                        accesorios exclusivos de Samsung.
                      </p>
                    </li>
                    <li>
                      <p>
                        <strong>Costo de reparación y accesorios:</strong>{" "}
                        Aunque ambos tienen gran resistencia al agua (incluso el
                        A57 suma IP69), reparar una pantalla Ceramic Shield 2 o
                        adquirir cargadores de 60 W+ y accesorios MagSafe
                        certificados implica un costo superior.
                      </p>
                    </li>
                  </ul>

                  <blockquote className="formatos-salida__verdict">
                    <p>
                      <strong>Veredicto Técnico Inicial</strong>
                      <br />
                      Desde el punto de vista de ingeniería, el{" "}
                      <strong>iPhone 18 Pro Max</strong> juega en una liga
                      completamente distinta en silicio (2 nm), óptica
                      (apertura variable + tetraprisma) y ancho de banda (USB
                      3.2 / Wi-Fi 7). Tu <strong>Samsung Galaxy A57 5G</strong>{" "}
                      sigue siendo un equipo muy racional, ligero y con 6 años
                      de soporte Android. Si ganas la rifa, el salto técnico es
                      enorme; la única decisión real será si te sientes cómodo
                      con el peso extra y las reglas más cerradas de iOS 27.
                    </p>
                  </blockquote>
                </div>
              ) : (
                <pre className="formatos-salida__markdown">
                  <code>{COMPARATIVA_MARKDOWN}</code>
                </pre>
              )}
            </div>
          </details>
        </section>

        <section className="formatos-salida__card">
          <h2>3. Iteración con preguntas pertinentes (personalización):</h2>

          <div className="formatos-salida__turns">
            <div className="formatos-salida__turn formatos-salida__turn--user">
              <span className="formatos-salida__turn-tag">Mi aclaración</span>

              <p>
                No te dije que podías hacer preguntas pertinentes para no hacer
                una comparativa genérica, sino preguntas más específicas para mí
                de ser necesario.
              </p>
            </div>
          </div>

          <details className="formatos-salida__details">
            <summary className="formatos-salida__summary">
              Ver las 6 preguntas de la IA, mis respuestas y la generación de
              PDF / Markdown
            </summary>

            <div className="formatos-salida__details-body">
              <div className="formatos-salida__turn">
                <span className="formatos-salida__turn-tag">
                  IA — 6 preguntas a la medida
                </span>

                <p>
                  ¡Excelente aclaración! Me parece perfecto, porque a nivel
                  técnico una comparativa cambia por completo dependiendo de
                  cómo exprimes el equipo y cuánta fricción te generaría saltar
                  de ecosistema.
                </p>

                <p>
                  Para armar una comparativa{" "}
                  <strong>hecha a tu medida</strong> (sin relleno genérico),
                  respóndeme lo que consideres relevante de estos 6 puntos:
                </p>

                <ol className="formatos-salida__numbered">
                  <li>
                    <p>
                      <strong>Tu ecosistema actual:</strong> ¿Qué otros
                      dispositivos usas a diario? (PC con Windows, Mac,
                      smartwatch, audífonos Bluetooth, tablet).{" "}
                      <em>
                        Esto define qué tanto sufrirías o ganarías en protocolos
                        de transferencia, códecs de audio (ej. LDAC vs. AAC) e
                        integración.
                      </em>
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Libertad del sistema (Android vs. iOS):</strong>{" "}
                      En tu A57, ¿dependes de funciones donde Android es mucho
                      más abierto? Por ejemplo: instalar APKs externos (
                      <em>sideloading</em>), conectar el teléfono por USB para
                      mover carpetas libremente, usar pantalla dividida, clonar
                      apps o gestión avanzada de archivos.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Carga de trabajo real:</strong> ¿Cuál es el uso
                      más exigente que le das al teléfono? (Juegos pesados,
                      multitarea intensa por trabajo, consumo multimedia, edición
                      de fotos/video, o apps específicas de productividad o
                      entrenamiento).
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Cámara y almacenamiento:</strong> ¿Te interesa la
                      parte técnica de foto/video (zoom óptico real, grabación
                      en formatos profesionales, modo nocturno avanzado) o
                      priorizas solo apuntar y disparar rápido? ¿Dónde guardas
                      tus respaldos (Google Fotos/Drive, nube, PC)?
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Conectividad, batería y uso rudo:</strong> ¿Qué
                      tan críticos son para ti detalles como usar{" "}
                      <strong>SIM física vs. eSIM</strong>, la autonomía en
                      jornadas muy largas o en exteriores (GPS, brillo bajo el
                      sol, resistencia), y la facilidad para conseguir accesorios
                      o servicio técnico en tu zona?
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>El escenario si ganas la rifa:</strong> Si te
                      llevas el iPhone 18 Pro Max, ¿tu intención es quedártelo si
                      el salto técnico te convence, o también estás midiendo si
                      te resulta más práctico venderlo y mantenerte en Android?
                    </p>
                  </li>
                </ol>

                <p>
                  Puedes responderme rápido por número (incluso en una línea por
                  punto) y con eso reestructuro la comparativa técnica, las
                  analogías y el veredicto enfocados 100% en tu caso.
                </p>
              </div>

              <div className="formatos-salida__turn formatos-salida__turn--user">
                <span className="formatos-salida__turn-tag">
                  Mis respuestas
                </span>

                <ol className="formatos-salida__numbered">
                  <li>
                    <p>Windows, un Relok Cubitt, Audífonos Cubitt.</p>
                  </li>
                  <li>
                    <p>No lo hago usualmente, en otrora, sí, ya no.</p>
                  </li>
                  <li>
                    <p>
                      Si puedo gestionar trabajo en el teléfono, sería genial,
                      por ahora me mantengo con lo básico.
                    </p>
                  </li>
                  <li>
                    <p>
                      Guardo todo en Google Drive, pago Google Ultra, no tiene
                      sentido pagar después Apple Cloud.
                    </p>
                  </li>
                  <li>
                    <p>
                      Es crítico conseguir repuestos en mi zona porque es
                      Venezuela.
                    </p>
                  </li>
                  <li>
                    <p>
                      Venderlo y mantenerme en Android con algo equivalente al
                      IPhone en el mercado.
                    </p>
                  </li>
                </ol>
              </div>

              <div className="formatos-salida__turn">
                <span className="formatos-salida__turn-tag">
                  IA — actualización y entrega en PDF / Markdown
                </span>

                <p>
                  Con tus 6 respuestas el panorama cambia por completo. Tus
                  restricciones técnicas (
                  <strong>
                    Windows + Cubitt + Google AI Ultra + repuestos en Venezuela
                    + intención de vender el iPhone
                  </strong>
                  ) convierten el análisis en una{" "}
                  <strong>evaluación de arquitectura a tres bandas</strong>: tu
                  equipo actual (<strong>Galaxy A57 5G</strong>), el premio (
                  <strong>iPhone 18 Pro Max</strong>) y el equivalente Android
                  más lógico al venderlo (<strong>Samsung Galaxy S26 Ultra</strong>
                  ).
                </p>

                <p className="formatos-salida__artifact-badge">
                  PDF generado: Comparativa Técnica Personalizada — A57 5G vs.
                  iPhone 18 Pro Max vs. S26 Ultra · 3 páginas
                </p>
              </div>

              <div className="formatos-salida__turn formatos-salida__turn--user">
                <span className="formatos-salida__turn-tag">Mi seguimiento</span>

                <p>Se me olvidó, también el Markdown.</p>
              </div>

              <div className="formatos-salida__turn">
                <span className="formatos-salida__turn-tag">
                  IA — exportación a Markdown
                </span>

                <p>
                  Voy a actualizar el archivo Markdown con la comparativa
                  técnica personalizada a tres bandas (Galaxy A57 5G vs. iPhone
                  18 Pro Max vs. Galaxy S26 Ultra), incluyendo todas las
                  analogías y el veredicto estratégico para tu caso.
                </p>
              </div>
            </div>
          </details>
        </section>

        <section className="formatos-salida__card">
          <h2>
            4. Resultado definitivo personalizado: Comparativa a tres bandas
          </h2>

          <div
            className="formatos-salida__format-switch"
            role="group"
            aria-label="Formato de visualización personalizada"
          >
            <button
              type="button"
              className={`formatos-salida__format-btn${
                finalView === "rendered"
                  ? " formatos-salida__format-btn--active"
                  : ""
              }`}
              aria-pressed={finalView === "rendered"}
              onClick={() => setFinalView("rendered")}
            >
              Vista renderizada (PDF / Web)
            </button>
            <button
              type="button"
              className={`formatos-salida__format-btn${
                finalView === "markdown"
                  ? " formatos-salida__format-btn--active"
                  : ""
              }`}
              aria-pressed={finalView === "markdown"}
              onClick={() => setFinalView("markdown")}
            >
              Código Markdown (.md)
            </button>
          </div>

          {finalView === "rendered" ? (
            <div className="formatos-salida__article">
              <p className="formatos-salida__eyebrow">
                ANÁLISIS TÉCNICO PERSONALIZADO · ECOSISTEMA WINDOWS, GOOGLE AI
                ULTRA Y VENEZUELA · 2026
              </p>
              <h3>Galaxy A57 5G vs. iPhone 18 Pro Max vs. Galaxy S26 Ultra</h3>
              <p className="formatos-salida__subtitle">
                <em>
                  Evaluación de arquitectura a tres bandas para tu escenario de
                  rifa: tu equipo actual, el premio y el equivalente Android
                  óptimo si decides vender el iPhone sellado.
                </em>
              </p>
              <p>
                Al incorporar tus restricciones reales —
                <strong>
                  PC con Windows, reloj y audífonos Cubitt, suscripción activa a
                  Google AI Ultra, necesidad de repuestos en Venezuela y la meta
                  de gestionar trabajo desde el teléfono
                </strong>
                — la comparación deja de ser genérica. La siguiente tabla
                contrasta tu <strong>Galaxy A57 5G</strong> frente al{" "}
                <strong>iPhone 18 Pro Max</strong> y su equivalente directo en
                Android, el <strong>Samsung Galaxy S26 Ultra</strong>.
              </p>

              <hr className="formatos-salida__divider" />

              <h4>1. Tabla Comparativa Técnica (A Tres Bandas)</h4>

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="comparativa-3way-caption"
                className="formatos-salida__table-wrapper"
              >
                <table className="formatos-salida__table formatos-salida__table--three-way">
                  <caption
                    id="comparativa-3way-caption"
                    className="formatos-salida__caption"
                  >
                    Comparativa técnica personalizada a tres bandas entre
                    Samsung Galaxy A57 5G, iPhone 18 Pro Max y Samsung Galaxy
                    S26 Ultra
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col">Subsistema / Criterio</th>
                      <th scope="col">
                        Samsung Galaxy A57 5G <em>(Tu equipo actual)</em>
                      </th>
                      <th scope="col">
                        iPhone 18 Pro Max <em>(Premio de la rifa)</em>
                      </th>
                      <th scope="col">
                        Samsung Galaxy S26 Ultra{" "}
                        <em>(Equivalente al venderlo)</em>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">
                        <strong>SoC y Litografía</strong>
                      </th>
                      <td>
                        <strong>Exynos 1680 (4 nm)</strong> · CPU 8 núcleos
                        (Cortex-A720/A520) · GPU Xclipse 550
                      </td>
                      <td>
                        <strong>Apple A20 Pro</strong> · CPU 6 núcleos (2
                        supernúcleos + 4 eficiencia) · GPU 7 núcleos con{" "}
                        <em>Neural Accelerators</em> · Doble Neural Engine
                      </td>
                      <td>
                        <strong>
                          Snapdragon 8 Elite Gen 5 for Galaxy (3 nm)
                        </strong>{" "}
                        · CPU 8 núcleos (2× Oryon V3 a 4.74 GHz) · GPU Adreno
                        840
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>Memoria y Bus</strong>
                      </th>
                      <td>
                        8 / 12 GB LPDDR5X · Almacenamiento{" "}
                        <strong>UFS 3.1</strong>
                      </td>
                      <td>
                        Memoria unificada de alto ancho de banda ·
                        Almacenamiento <strong>NVMe</strong> (256 GB a 2 TB)
                      </td>
                      <td>
                        12 / 16 GB LPDDR5X · Almacenamiento{" "}
                        <strong>UFS 4.0</strong> (hasta 1 TB)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>USB y Trabajo Externo</strong>
                      </th>
                      <td>
                        <strong>USB-C 2.0</strong> (480 Mb/s) · Sin salida de
                        video · <strong>Sin Samsung DeX</strong>
                      </td>
                      <td>
                        <strong>USB-C 3</strong> (10 Gb/s) · Salida DisplayPort
                        solo en modo espejo (sin entorno de escritorio)
                      </td>
                      <td>
                        <strong>USB-C 3.2</strong> · Salida DisplayPort +{" "}
                        <strong>Samsung DeX</strong> (escritorio completo
                        cableado o inalámbrico)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>Pantalla y Lectura</strong>
                      </th>
                      <td>
                        6.7&quot; Super AMOLED+ · FHD+ (385 ppi) · 120 Hz ·
                        1,900 nits
                      </td>
                      <td>
                        6.9&quot; Super Retina XDR OLED · 460 ppi · ProMotion
                        1–120 Hz · 3,000 nits
                      </td>
                      <td>
                        6.9&quot; Dynamic AMOLED 2X · QHD+ (498 ppi) · 1–120 Hz
                        · Antirreflejo + <strong>Privacy Display</strong>{" "}
                        integrado
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>Cámaras y Video</strong>
                      </th>
                      <td>
                        50 MP (OIS) + 12 MP UGA + 5 MP Macro · Video 4K@30fps
                      </td>
                      <td>
                        Triple 48 MP Pro Fusion · Principal con{" "}
                        <strong>apertura variable (f/1.48–f/4.0)</strong> · Tele
                        tetraprisma 4x/8x · ProRes 4K@120fps
                      </td>
                      <td>
                        200 MP (f/1.4, OIS) + 50 MP UGA + Tele 3x (10 MP) +
                        Periscopio 5x (50 MP) · Video 8K@30fps / 4K@120fps
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>Energía y Carga</strong>
                      </th>
                      <td>5,000 mAh · 45 W cable · Sin carga inalámbrica</td>
                      <td>
                        Alta eficiencia · 50% en ~15 min (60 W+) · MagSafe / Qi2
                        de 25 W
                      </td>
                      <td>
                        5,000 mAh · <strong>60 W cable</strong> · 25 W
                        inalámbrica Qi2 + carga inversa
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>Chasis y Peso</strong>
                      </th>
                      <td>
                        6.9 mm · <strong>179 g</strong> (muy ligero) · IP68
                      </td>
                      <td>
                        8.75 mm · <strong>249 g</strong> (pesado) · Unibody
                        aluminio + Ceramic Shield 2 · IP68
                      </td>
                      <td>
                        7.9 mm · <strong>214 g</strong> · Gorilla Glass Armor
                        2 + <strong>S Pen integrado</strong> · IP68
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>Integración Windows</strong>
                      </th>
                      <td>
                        <strong>Nativa y profunda</strong> (
                        <em>Enlace a Windows</em> + <em>Quick Share</em>)
                      </td>
                      <td>
                        <strong>Limitada</strong> (notificaciones y llamadas por
                        Bluetooth; sin arrastrar archivos ni espejo de apps)
                      </td>
                      <td>
                        <strong>Máxima</strong> (<em>Enlace a Windows</em>{" "}
                        completo + <em>Quick Share</em> + <em>DeX</em> en PC)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>Google AI Ultra</strong>
                      </th>
                      <td>
                        <strong>Nativa en el SO</strong> (respaldos de sistema,
                        WhatsApp, Drive y Fotos sin fricción)
                      </td>
                      <td>
                        <strong>Secundaria</strong> (iOS exige iCloud para
                        respaldos completos y pausa subidas en segundo plano)
                      </td>
                      <td>
                        <strong>Nativa en el SO</strong> (aprovechas 100% tu
                        suscripción sin pagar doble nube)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>SIM en Venezuela</strong>
                      </th>
                      <td>
                        <strong>Dual Nano-SIM + eSIM</strong> (total
                        flexibilidad)
                      </td>
                      <td>
                        Modelos importados de EE. UU. son{" "}
                        <strong>solo eSIM</strong> (sin bandeja física)
                      </td>
                      <td>
                        <strong>Nano-SIM + eSIM</strong> (soporta cualquier
                        operadora local al instante)
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        <strong>Reparabilidad (VZLA)</strong>
                      </th>
                      <td>
                        <strong>Alta</strong> (repuestos comunes, sin bloqueo
                        criptográfico de piezas)
                      </td>
                      <td>
                        <strong>Crítica / Costosa</strong> (piezas serializadas
                        por software; sin Apple Store oficial)
                      </td>
                      <td>
                        <strong>Media-Alta</strong> (repuestos costosos por
                        gama, pero amplia red técnica Samsung y sin bloqueo de
                        sensores)
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <hr className="formatos-salida__divider" />

              <h4>2. Análisis Técnico Profundo y Analogías para tu Caso</h4>

              <p>
                Dado que ya no dependes de <em>sideloading</em> ni
                modificaciones avanzadas, tu experiencia diaria se define por
                cuatro cuellos de botella técnicos muy concretos:
              </p>

              <h5>A. Ecosistema Windows y gestión laboral</h5>
              <ul className="formatos-salida__bullets">
                <li>
                  <p>
                    <strong>Lo técnico:</strong> El A57 monta un puerto{" "}
                    <strong>USB-C 2.0</strong> que bloquea físicamente el
                    protocolo <em>DisplayPort Alt Mode</em> (sin Samsung DeX).
                    El iPhone 18 Pro Max ofrece <strong>USB 3 a 10 Gb/s</strong>
                    , pero iOS carece de gestor de ventanas de escritorio: solo
                    proyecta un espejo de la pantalla. El S26 Ultra combina{" "}
                    <strong>USB 3.2</strong>, <strong>Samsung DeX</strong>{" "}
                    (escritorio real en tu monitor o PC Windows),{" "}
                    <strong>S Pen</strong> para firmar y anotar documentos, y{" "}
                    <strong>Privacy Display</strong> por hardware para proteger
                    información laboral.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>La analogía:</strong>{" "}
                    <em>
                      El A57 es un escritorio portátil compacto; el iPhone es un
                      motor de Fórmula 1 en una cabina sellada; el S26 Ultra es
                      una estación de trabajo modular que se acopla directo a tu
                      PC.
                    </em>
                  </p>
                </li>
              </ul>

              <h5>B. Conflicto de Google AI Ultra en iOS</h5>
              <ul className="formatos-salida__bullets">
                <li>
                  <p>
                    <strong>Lo técnico:</strong> En iOS el sistema de archivos
                    está aislado (<em>sandboxed</em>) y el planificador en
                    segundo plano (<em>BGTaskScheduler</em>) congela las apps de
                    terceros. Aunque instales Google Drive y Google Fotos, iOS
                    pausará subidas pesadas y seguirá exigiendo{" "}
                    <strong>iCloud</strong> (solo 5 GB gratis) para respaldos
                    completos y copias de WhatsApp.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>La analogía:</strong>{" "}
                    <em>
                      Es como tener un galpón industrial ya pago en la esquina,
                      pero vivir en un edificio donde el conserje te obliga a
                      guardar tus maletas en un casillero diminuto del lobby.
                    </em>
                  </p>
                </li>
              </ul>

              <h5>C. Reloj y audífonos Cubitt (protocolos Bluetooth)</h5>
              <ul className="formatos-salida__bullets">
                <li>
                  <p>
                    <strong>Lo técnico:</strong> En iOS, los relojes de terceros
                    usan el protocolo <strong>ANCS</strong> (
                    <em>Apple Notification Center Service</em>), que es de solo
                    lectura: verás avisos, pero iOS bloquea responder mensajes
                    desde el reloj y suele cerrar la app en segundo plano. En
                    Android, <em>Notification Listener</em> permite comunicación
                    bidireccional completa y mejor negociación de códecs
                    Bluetooth.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>La analogía:</strong>{" "}
                    <em>
                      En Android tu reloj Cubitt es un asistente que lee y
                      contesta por ti; en iOS, Apple le pone cinta adhesiva en
                      la boca.
                    </em>
                  </p>
                </li>
              </ul>

              <h5>D. Reparabilidad y SIM en Venezuela</h5>
              <ul className="formatos-salida__bullets">
                <li>
                  <p>
                    <strong>Lo técnico:</strong> Apple empareja
                    criptográficamente módulos críticos (pantalla, batería, Face
                    ID, cámaras) a la placa base; cambiar una pieza sin
                    calibración oficial genera alertas o pérdida de funciones.
                    Además, la mayoría de los iPhone 18 Pro Max importados de
                    EE. UU. son <strong>solo eSIM</strong>.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>La analogía:</strong>{" "}
                    <em>
                      Es como manejar un deportivo europeo cuyas piezas
                      requieren enlazarse a un servidor en Alemania; un Samsung
                      de gama alta sigue siendo costoso de reparar, pero tiene
                      talleres locales, repuestos en el mercado y acepta SIM
                      física y eSIM.
                    </em>
                  </p>
                </li>
              </ul>

              <hr className="formatos-salida__divider" />

              <h4>3. Veredicto Estratégico para la Rifa</h4>

              <blockquote className="formatos-salida__verdict">
                <p>
                  <strong>Recomendación principal:</strong> Tu decisión de{" "}
                  <strong>vender el iPhone 18 Pro Max sellado</strong> si ganas
                  la rifa es técnica y financieramente la jugada más
                  inteligente.
                </p>
              </blockquote>

              <p>
                Sin abrir la caja conserva su valor máximo de reventa en
                Venezuela. Con ese capital puedes dar el salto a un{" "}
                <strong>Samsung Galaxy S26 Ultra</strong>:
              </p>

              <ol className="formatos-salida__numbered">
                <li>
                  <p>
                    Obtienes potencia élite al mismo nivel (Snapdragon 8 Elite
                    Gen 5, UFS 4.0, cámara de 200 MP).
                  </p>
                </li>
                <li>
                  <p>
                    Desbloqueas productividad real con{" "}
                    <strong>Samsung DeX, S Pen y Windows</strong>.
                  </p>
                </li>
                <li>
                  <p>
                    Exprimes al 100% tu <strong>Google AI Ultra</strong> y tus
                    dispositivos <strong>Cubitt</strong>.
                  </p>
                </li>
                <li>
                  <p>
                    Mantienes soporte técnico viable y{" "}
                    <strong>SIM física + eSIM</strong> en el país.
                  </p>
                </li>
              </ol>
            </div>
          ) : (
            <pre className="formatos-salida__markdown">
              <code>{COMPARATIVA_PERSONALIZADA_MARKDOWN}</code>
            </pre>
          )}
        </section>
      </div>
    </article>
  );
}
