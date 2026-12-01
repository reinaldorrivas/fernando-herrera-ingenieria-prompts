export function ConsejosSalud() {
  return (
    <div className="mejorar-prompts__sections">
      <section className="mejorar-prompts__card">
        <h2>1. Prompt inicial (genérico):</h2>

        <ul className="mejorar-prompts__list">
          <li>
            <p>Dame consejos de salud.</p>
          </li>
        </ul>
      </section>

      <section className="mejorar-prompts__card">
        <h2>2. Respuesta inicial de la IA:</h2>

        <div className="mejorar-prompts__response-box">
          <p>
            Mantener una buena salud a los treinta y tantos se basa en construir
            hábitos sostenibles que protejan tu energía diaria y prevengan
            problemas a largo plazo. Aquí tienes cuatro pilares fundamentales:
          </p>

          <ul className="mejorar-prompts__bullets">
            <li>
              <p>
                <strong>
                  Prioriza el entrenamiento de fuerza y la movilidad:
                </strong>{" "}
                A partir de los 30 años comienza una pérdida gradual de masa
                muscular y densidad ósea. Combina actividad cardiovascular (como
                caminatas rápidas o senderismo) con ejercicios de resistencia al
                menos dos o tres veces por semana para proteger tus
                articulaciones y mantener un metabolismo activo.
              </p>
            </li>
            <li>
              <p>
                <strong>Protege la calidad de tu sueño:</strong> Dormir entre 7
                y 8 horas constantes regula tus hormonas, mejora la
                concentración y acelera la recuperación física. Intenta mantener
                horarios fijos para acostarte y levantarte, y evita pantallas o
                comidas pesadas al menos una hora antes de dormir.
              </p>
            </li>
            <li>
              <p>
                <strong>Aliméntate con foco en proteína y fibra:</strong>{" "}
                Asegúrate de incluir una fuente de proteína magra, vegetales
                variados y grasas saludables en cada comida principal para
                mantener estables tus niveles de energía. Mantente bien
                hidratado durante todo el día, priorizando el agua natural sobre
                bebidas azucaradas o alcohol.
              </p>
            </li>
            <li>
              <p>
                <strong>Haz chequeos médicos preventivos:</strong> No esperes a
                sentir molestias para ir al médico. Realizarse analíticas
                anuales (perfil lipídico, glucosa, función hepática y renal) y
                controlar la presión arterial permite detectar y corregir
                desajustes a tiempo.
              </p>
            </li>
          </ul>
        </div>
      </section>

      <section className="mejorar-prompts__card">
        <h2>3. Prompt mejorado:</h2>

        <div className="mejorar-prompts__prompt-box">
          <p>
            Dame consejos de salud considerando que tengo gastritis desde hace
            años, reflujo, colon irritable, hemorroides, depresión aguda y
            trastorno de ansiedad generalizada.
          </p>

          <p>
            Quisiera saber qué recomendaciones de fuentes oficiales (Porque la
            fiabilidad es lo primero) cuáles son las recomendaciones más sólidas,
            digo, las que en promedio son las más generales y efectivas.
          </p>

          <p>
            Tengo 11 años en tratamiento para la depresión con idas y venidas.
          </p>

          <p>Gastritis de niño.</p>

          <p>Lo demás me reapareció a mis 30 con el colon irritable.</p>

          <p>No me acuerdo de otros detalles.</p>

          <p>Tomo escitalopram 20mg, Alprazolam LP 2mg Alprazolam 2mg</p>

          <p>
            En algún momento tome risperidona, soy hipersensible y tuve que
            cambiarlo a aripiprazol y tomar flurazepam 30mg para conciliar sueño
            aparte del alprazolam porque tenía en ese momento trastorno de
            pánico.
          </p>

          <p>
            Con el estómago tengo distensión heces sólidas, pero aplanadas,
            mucosa... Aunque me salió la duda si una amibiasis o gardiasis puede
            tener mucho tiempo, sólo por salir de dudas porque hace poco estuve
            en tratamiento de metronidazol y ciprofloxazina por 10 días.
          </p>

          <p>
            Gastritis de muchacho tuve, pero creo que salió de nuevo, de hecho,
            por la distensión abdominal, creo que ahora se nota más la hernia
            umbilical de nacimiento.
          </p>

          <p>
            Cualquier pregunta que tengas, por favor, hazla, así puedes llenar
            los vacíos, de hecho, primero estudia el caso, analiza, ve las
            preguntas pertinentes según mi caso, respondo y luego ya puedes
            darme las recomendaciones.
          </p>
        </div>
      </section>

      <section className="mejorar-prompts__card">
        <h2>4. Proceso iterativo (preguntas, respuestas y ajustes):</h2>

        <p className="mejorar-prompts__lead">
          Este ejercicio se refinó en varias rondas de preguntas aclaratorias y
          ajustes antes de llegar a la guía definitiva. Despliega cada ronda
          para revisar el intercambio completo:
        </p>

        <div className="mejorar-prompts__details-group">
          <details className="mejorar-prompts__details">
            <summary className="mejorar-prompts__summary">
              Ronda 1: Preguntas iniciales de la IA y mis respuestas
            </summary>

            <div className="mejorar-prompts__details-body">
              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">IA</span>

                <p>
                  Recopilar todos estos antecedentes médicos y entender cómo se
                  conectan es el paso más acertado antes de darte
                  recomendaciones. En casos donde coexisten afecciones
                  gastrointestinales (gastritis, reflujo, síndrome de intestino
                  irritable, hemorroides, hernia umbilical) y salud mental
                  (depresión y ansiedad de larga evolución), existe una fuerte
                  interacción bidireccional a través del{" "}
                  <strong>eje intestino-cerebro</strong>, además de los efectos
                  que los tratamientos farmacológicos y las infecciones
                  recientes tienen sobre la mucosa y la motilidad digestiva.
                </p>

                <p>
                  Para darte pautas basadas en guías clínicas oficiales (como
                  las de la Organización Mundial de Gastroenterología, el
                  Colegio Americano de Gastroenterología y guías psiquiátricas
                  internacionales) que sean realmente seguras y efectivas para tu
                  cuadro, necesito aclarar algunos puntos clave:
                </p>

                <h3>1. Síntomas digestivos actuales y signos de alerta</h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Cambios en las heces y distensión:</strong>{" "}
                      Mencionas heces sólidas, aplanadas y con mucosidad. ¿Desde
                      hace cuánto tiempo notas este cambio en la forma de las
                      heces? ¿Has notado algún rastro de sangre (roja brillante
                      en el papel o muy oscura/negra en las heces), dolor
                      abdominal que te despierte por la noche o pérdida de peso
                      sin haberla buscado?
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Tratamiento antibiótico reciente:</strong> ¿Qué
                      motivó exactamente el ciclo de 10 días con metronidazol y
                      ciprofloxacina (te hicieron algún examen de heces previo o
                      fue empírico)? ¿Cómo reaccionó tu estómago e intestino
                      durante y después de tomarlos?
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Reflujo y hernia umbilical:</strong> ¿Estás
                      tomando algún protector gástrico actualmente (como
                      omeprazol o esomeprazol) para la gastritis y el reflujo?
                      Respecto a la hernia umbilical, ¿se oculta fácilmente al
                      acostarte o presionarla suavemente, o sientes dolor
                      punzante en esa zona?
                    </p>
                  </li>
                </ul>

                <h3>2. Esquema farmacológico y sueño</h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Uso de alprazolam:</strong> Indicas tomar
                      Alprazolam LP de 2 mg y Alprazolam de 2 mg. ¿Cómo los
                      tienes distribuidos en el día (por ejemplo, el LP en la
                      mañana y el de liberación inmediata en la noche o en
                      momentos de crisis), y desde hace cuánto tiempo mantienes
                      esa dosis?
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Descanso y energía:</strong> ¿Sigues tomando
                      flurazepam o aripiprazol actualmente, o tu esquema actual
                      es únicamente escitalopram y alprazolam? ¿Cómo es tu
                      calidad de sueño y nivel de energía durante el día en este
                      momento?
                    </p>
                  </li>
                </ul>

                <h3>3. Hábitos diarios y factores físicos</h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Alimentación e hidratación:</strong> ¿Cómo es un
                      día típico de comidas para ti en cuanto a horarios,
                      consumo de fibra, café, irritantes o comidas pesadas en la
                      noche, y cuánta agua tomas aproximadamente al día?
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Actividad física y esfuerzo:</strong> ¿Realizas
                      alguna actividad física regular actualmente (caminatas,
                      ejercicio de fuerza, etc.)? ¿Sueles hacer mucho esfuerzo
                      al evacuar debido a la consistencia de las heces?
                    </p>
                  </li>
                </ul>

                <p>
                  Responde a lo que recuerdes o te resulte más cómodo detallar;
                  con ese panorama completo podré estructurar las
                  recomendaciones médicas y de estilo de vida más sólidas y
                  adaptadas a tu situación.
                </p>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">
                  Mi respuesta — parte 1
                </span>

                <p>
                  Cambios en las heces y distensión: Mencionas heces sólidas,
                  aplanadas y con mucosidad. ¿Desde hace cuánto tiempo notas
                  este cambio en la forma de las heces? ¿Has notado algún rastro
                  de sangre (roja brillante en el papel o muy oscura/negra en las
                  heces), dolor abdominal que te despierte por la noche o pérdida
                  de peso sin haberla buscado?
                </p>

                <p>
                  Ya hace tiempo, a veces rastro de sangre roja brillante y
                  distención, no dolor, no he perdido peso, he ganado peso, pero
                  sé que por la dieta, en el trabajo comemos mucha chatarra en
                  las horas extras.
                </p>

                <p>
                  ¿Qué motivó exactamente el ciclo de 10 días con metronidazol y
                  ciprofloxazina (te hicieron algún examen de heces previo o fue
                  empírico)? ¿Cómo reaccionó tu estómago e intestino durante y
                  después de tomarlos?
                </p>

                <p>
                  Todo comenzó con una bronquitis y me recetaron azitromicina
                  por 5 días, vengo de fatiga crónica por demasiadas horas de
                  trabajo, de hecho, esos días estaban limpiando los aires
                  acondicionados mientras trabajabamos, luego de caer enfermo
                  empezó el malestar de infección gastrointestinal.
                </p>
              </div>

              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">
                  IA — seguimiento
                </span>

                <p>
                  Gracias por detallar esa secuencia; aclara enormemente lo
                  ocurrido en tu sistema digestivo. La cadena de{" "}
                  <strong>azitromicina por 5 días</strong> seguida de{" "}
                  <strong>metronidazol y ciprofloxacina por 10 días</strong>{" "}
                  representa una carga antibiótica muy intensa. Es clínicamente
                  habitual que, tras erradicar tanto bacterias dañinas como
                  microbiota beneficiosa, aparezca una{" "}
                  <strong>disbiosis post-antibiótica</strong> o un cuadro de{" "}
                  <strong>
                    síndrome de intestino irritable (SII) post-infeccioso
                  </strong>
                  , lo que explica la distensión abdominal, la mucosidad y las
                  heces alteradas, sumado al impacto del agotamiento laboral y
                  la comida ultraprocesada.
                </p>

                <p>
                  Asimismo, el rastro de sangre roja brillante en heces sólidas
                  suele asociarse con frecuencia a las hemorroides o pequeñas
                  fisuras anales por el paso de deposiciones duras, aunque
                  cualquier sangrado rectal y cambio persistente en el calibre
                  de las heces (heces aplanadas) siempre amerita valoración
                  directa por gastroenterología para descartar causas locales
                  con certeza.
                </p>

                <p>
                  Para terminar de armar tus recomendaciones basadas en guías
                  oficiales, solo faltan las respuestas breves a los puntos
                  restantes (puedes responder en pocas palabras):
                </p>

                <ol className="mejorar-prompts__numbered">
                  <li>
                    <p>
                      <strong>Protector gástrico y hernia:</strong> ¿Tomas
                      actualmente algún medicamento para la gastritis/reflujo
                      (ej. omeprazol)? ¿Tu hernia umbilical se oculta sin dolor
                      al acostarte o presionarla suavemente?
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Esquema de medicación:</strong> ¿Cómo repartes en
                      el día el Alprazolam LP 2 mg y el Alprazolam 2 mg, y
                      sigues tomando flurazepam o aripiprazol?
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Sueño y esfuerzo:</strong> ¿Cuántas horas duermes
                      en medio de estas jornadas con horas extras, y haces mucho
                      esfuerzo al evacuar?
                    </p>
                  </li>
                </ol>

                <p>
                  En cuanto me respondas estos tres puntos, paso directamente a
                  darte el plan completo con las recomendaciones clínicas más
                  sólidas para cada una de tus condiciones.
                </p>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">
                  Mi respuesta — parte 2
                </span>

                <p>
                  ¿Estás tomando algún protector gástrico actualmente (como
                  omeprazol o esomeprazol) para la gastritis y el reflujo?
                  Respecto a la hernia umbilical, ¿se oculta fácilmente al
                  acostarte o presionarla suavemente, o sientes dolor punzante
                  en esa zona? esomeprazol, no se oculta, no siento dolor como
                  tal, sólo presión.
                </p>

                <p>
                  Uso de alprazolam: Indicas tomar Alprazolam LP de 2 mg y
                  Alprazolam de 2 mg. ¿Cómo los tienes distribuidos en el día
                  (por ejemplo, el LP en la mañana y el de liberación inmediata
                  en la noche o en momentos de crisis), y desde hace cuánto
                  tiempo mantienes esa dosis?
                </p>

                <p>2 lp mañana 2mg de noche para dormir.</p>

                <p>
                  Alimentación e hidratación: ¿Cómo es un día típico de comidas
                  para ti en cuanto a horarios, consumo de fibra, café,
                  irritantes o comidas pesadas en la noche, y cuánta agua tomas
                  aproximadamente al día?
                </p>

                <p>
                  Con el estrés comencé a tomar mucho café y a volver a fumar,
                  dejé de fumar y ahora tomo café descafeinado.
                </p>

                <p>
                  : ¿Sigues tomando flurazepam o aripiprazol actualmente, o tu
                  esquema actual es únicamente escitalopram y alprazolam? ¿Cómo
                  es tu calidad de sueño y nivel de energía durante el día en
                  este momento? Ya no los tomo, pero es 2026 en venezuela, perdí
                  trabajo, conseguí trabajo pero explotador y perdí mi casa...
                  pero he manejado la situación lo mejor que puedo, pero ha
                  repercutido, pues. no duermo tan bien.
                </p>

                <p>Tomo tres litros de agua diarios.</p>

                <p>
                  si tengo qué hacer algo de esfuerzo al evacuar y estaba ya mes
                  y medio en el gym 5 días a la semana.
                </p>

                <p>Ahora con esto puedes preguntar más.</p>
              </div>
            </div>
          </details>

          <details className="mejorar-prompts__details">
            <summary className="mejorar-prompts__summary">
              Ronda 2: Conexiones críticas (gimnasio, hernia y medicación)
            </summary>

            <div className="mejorar-prompts__details-body">
              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">IA</span>

                <p>
                  Primero que nada, quiero validar el peso enorme de lo que
                  estás atravesando. Perder un trabajo, perder tu casa y
                  sostener una jornada laboral explotadora mientras mantienes
                  una rutina de entrenamiento y logras dejar el cigarrillo habla
                  de una resiliencia extraordinaria. Es completamente
                  comprensible que el cuerpo y el sueño pasen factura bajo un
                  nivel de estrés crónico tan alto.
                </p>

                <p>
                  Con los datos que acabas de dar,{" "}
                  <strong>
                    el cuadro clínico está muy claro y ya no necesito hacerte
                    muchas más preguntas
                  </strong>
                  , pero acaban de surgir{" "}
                  <strong>dos conexiones críticas</strong> entre tu rutina
                  actual y tus síntomas físicos que vale la pena confirmar
                  brevemente antes de darte las recomendaciones completas:
                </p>

                <ol className="mejorar-prompts__numbered">
                  <li>
                    <p>
                      <strong>Gimnasio y hernia umbilical irreductible:</strong>{" "}
                      Mencionas que tu hernia umbilical{" "}
                      <strong>no se oculta</strong> al acostarte o presionarla
                      (lo que en medicina se denomina una hernia{" "}
                      <em>incarcerada</em> o no reductible, aunque actualmente
                      no te duela y solo sientas presión) y que llevas mes y
                      medio yendo al gimnasio 5 días a la semana.{" "}
                      <strong>
                        ¿Qué tipo de ejercicios haces en el gimnasio?
                      </strong>{" "}
                      En particular, ¿levantas pesas pesadas, haces sentadillas,
                      peso muerto o ejercicios abdominales que aumenten mucho la
                      presión dentro del abdomen (maniobra de Valsalva)?
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Esomeprazol y dosis de alprazolam:</strong> ¿Tomas
                      el esomeprazol en ayunas (30 minutos antes del desayuno) y
                      desde hace cuánto tiempo lo tomas de forma continua?
                      Asimismo, ¿la dosis actual de 4 mg diarios de alprazolam
                      (2 mg LP en la mañana + 2 mg en la noche) es la que te
                      indicó tu psiquiatra para esta etapa o la has tenido que
                      ajustar por el insomnio y el estrés reciente?
                    </p>
                  </li>
                </ol>

                <p>
                  Si quieres responder solo a estas dos últimas preguntas, ya
                  tendré el 100% de las piezas del rompecabezas para entregarte
                  la guía completa basada en las recomendaciones médicas más
                  sólidas. (O si prefieres que pase directo a las
                  recomendaciones con lo que ya tenemos, dímelo y lo hacemos de
                  inmediato).
                </p>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">Mi respuesta</span>

                <p>
                  ¿Qué tipo de ejercicios haces en el gimnasio? En particular,
                  ¿levantas pesas pesadas, haces sentadillas, peso muerto o
                  ejercicios abdominales que aumenten mucho la presión dentro
                  del abdomen (maniobra de Valsalva)? Levanto pesado y jamás me
                  ha dado problemas, hago abs o core por montón, me encanta peso
                  muerto y me encanta entrenar
                </p>

                <p>
                  Esomeprazol y dosis de alprazolam: ¿Tomas el esomeprazol en
                  ayunas (30 minutos antes del desayuno) y desde hace cuánto
                  tiempo lo tomas de forma continua? Asimismo, ¿la dosis actual
                  de 4 mg diarios de alprazolam (2 mg LP en la mañana + 2 mg en
                  la noche) es la que te indicó tu psiquiatra para esta etapa o
                  la has tenido que ajustar por el insomnio y el estrés
                  reciente?
                </p>

                <p>
                  Esomeprasol por lo reciente de la infección gastrointestinal
                  lo del alprazolam antes estaba en 10 y 1lp 1 mg normal por la
                  fatiga cronica y estres reciente.
                </p>
              </div>
            </div>
          </details>

          <details className="mejorar-prompts__details">
            <summary className="mejorar-prompts__summary">
              Borrador inicial de la guía y actualización por nuevo dato (hígado
              graso)
            </summary>

            <div className="mejorar-prompts__details-body">
              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">
                  IA — primera versión de la guía
                </span>

                <p>
                  A partir de todo tu cuadro clínico, las recomendaciones con
                  mayor respaldo en guías médicas internacionales —como el{" "}
                  <strong>Colegio Americano de Gastroenterología (ACG)</strong>,
                  la{" "}
                  <strong>
                    Organización Mundial de Gastroenterología (WGO)
                  </strong>
                  , la <strong>Asociación Americana de Psiquiatría (APA)</strong>
                  , las guías <strong>NICE</strong> y la{" "}
                  <strong>Sociedad Europea de Hernia (EHS)</strong>— apuntan a
                  intervenir sobre cuatro frentes conectados entre sí: seguridad
                  física inmediata, recuperación digestiva post-antibiótica,
                  estabilidad neuroquímica del sueño y manejo del estrés
                  extremo.
                </p>

                <h3>
                  1. Prioridad de seguridad física: hernia umbilical, pesas y
                  hemorroides
                </h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>
                        Ajuste inmediato en el gimnasio (Guías EHS):
                      </strong>{" "}
                      Una hernia umbilical que no se oculta al acostarte se
                      clasifica como <em>incarcerada</em> (irreductible). Aunque
                      hoy solo sientas presión y te encante entrenar pesado, el
                      peso muerto con cargas máximas y los ejercicios
                      abdominales tradicionales disparan la presión
                      intraabdominal mediante la maniobra de Valsalva (aguantar
                      la respiración). Esa presión empuja contenido hacia la
                      hernia, fuerza el ácido hacia el esófago (reflujo) e
                      inflama las venas hemorroidales.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Qué hacer:</strong> No dejes de entrenar —es uno
                      de tus mejores protectores contra la depresión—, pero
                      cambia temporalmente el estímulo: usa cargas moderadas (12
                      a 15 repeticiones controladas sin llegar al fallo
                      absoluto),{" "}
                      <strong>exhala siempre durante el esfuerzo</strong> sin
                      bloquear la respiración y suspende los abdominales de
                      flexión o carga directa hasta que un cirujano general
                      evalúe la hernia.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Signos de alarma quirúrgica:</strong> Acude de
                      inmediato a urgencias si notas dolor agudo o punzante en
                      el ombligo, endurecimiento repentino del bulto,
                      enrojecimiento de la piel, náuseas o vómitos.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Mecánica al evacuar (Guías ACG):</strong> Hacer
                      esfuerzo empeora tanto la hernia como el sangrado
                      hemorroidal. Coloca un banquito pequeño bajo tus pies al
                      sentarte en el inodoro para elevar las rodillas (posición
                      en cuclillas modificada); esto relaja el músculo
                      puborrectal y facilita la salida de las heces sin pujar.
                      Limita el tiempo en el baño a un máximo de 3 a 5 minutos y
                      utiliza baños de asiento con agua tibia (10-15 minutos) si
                      hay molestia anal.
                    </p>
                  </li>
                </ul>

                <h3>
                  2. Recuperación digestiva: SII post-antibiótico, gastritis y
                  reflujo
                </h3>

                <p>
                  La combinación de 15 días de antibióticos de amplio espectro
                  (azitromicina + metronidazol + ciprofloxacina), comida
                  ultraprocesada en jornadas largas y estrés agudo altera
                  profundamente la microbiota y la motilidad intestinal,
                  explicando la distensión, la mucosidad y las heces aplanadas.
                </p>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>
                        Fibra soluble como primera línea (Guías ACG):
                      </strong>{" "}
                      Para el síndrome de intestino irritable (SII) con heces
                      duras y hemorroides, la intervención dietética con mayor
                      evidencia es la <strong>fibra soluble</strong>,
                      específicamente el <strong>psyllium (ispaghula)</strong>.
                      A diferencia de la fibra insoluble (salvado, vegetales
                      crudos en exceso), el psyllium absorbe agua formando un
                      gel suave que da volumen y ablanda las heces sin generar
                      exceso de gas. Aprovecha que ya tomas 3 litros de agua al
                      día para introducirlo de forma gradual.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Restauración de la microbiota (Guías WGO):
                      </strong>{" "}
                      Tras tres antibióticos seguidos, las guías respaldan el
                      uso de probióticos con cepas estudiadas para disbiosis
                      post-antibiótica, como <em>Saccharomyces boulardii</em> o{" "}
                      <em>Lactobacillus rhamnosus GG</em>. Si persiste la duda
                      de parasitosis residual tras haber tomado metronidazol, un
                      examen seriado de heces (3 muestras) permite descartarlo
                      con certeza sin volver a medicarte empíricamente.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Uso correcto del esomeprazol y horarios de comida (Guías
                        ACG):
                      </strong>{" "}
                      Toma el esomeprazol estrictamente{" "}
                      <strong>30 a 45 minutos antes del desayuno</strong> (en
                      ayunas) para que actúe sobre las bombas de ácido activas,
                      y úsalo por un ciclo acotado (4 a 8 semanas) bajo
                      seguimiento médico, ya que su uso crónico innecesario
                      favorece el sobrecrecimiento bacteriano y la distensión.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Estrategia realista contra la comida chatarra y el
                        reflujo:
                      </strong>{" "}
                      Evita acostarte antes de que pasen{" "}
                      <strong>2.5 a 3 horas</strong> desde tu última comida y
                      eleva ligeramente la cabecera de la cama si tienes reflujo
                      nocturno. Para las horas extras, sustituye los
                      ultraprocesados por opciones portátiles de fácil digestión
                      (avena cocida, banano maduro, arroz blanco, pollo o
                      huevos cocidos). Mantén firme tu decisión de haber dejado
                      el cigarrillo: la nicotina relaja el esfínter esofágico
                      inferior y agrava directamente la gastritis y el reflujo.
                    </p>
                  </li>
                </ul>

                <h3>3. Salud mental, sueño y esquema farmacológico</h3>

                <p>
                  Afrontar la pérdida del empleo, la pérdida de tu vivienda y un
                  trabajo explotador mientras sostienes tu entrenamiento y dejas
                  de fumar demuestra una enorme capacidad de resistencia, pero
                  mantiene tu sistema nervioso en estado de amenaza constante
                  (eje intestino-cerebro hiperactivo).
                </p>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>
                        Revisión del esquema de alprazolam (Guías APA y NICE):
                      </strong>{" "}
                      El escitalopram (20 mg) es tu tratamiento estabilizador de
                      base para la depresión y el trastorno de ansiedad
                      generalizada. Subir el alprazolam a{" "}
                      <strong>4 mg diarios</strong> (2 mg LP en la mañana + 2 mg
                      en la noche) es comprensible ante una crisis vital severa,
                      pero esa dosis genera tolerancia rápida, fragmenta las
                      fases profundas del sueño (causando fatiga diurna pese a
                      dormir) y produce ansiedad de rebote.{" "}
                      <strong>
                        Nunca reduzcas ni suspendas el alprazolam de golpe
                      </strong>{" "}
                      (puede provocar abstinencia aguda); agenda una cita con tu
                      psiquiatra para revisar la dosis de 4 mg y diseñar una
                      reducción muy gradual o un ajuste más seguro para el
                      descanso.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Higiene del sueño bajo estrés crónico (Estándar TCC-I):
                      </strong>
                    </p>
                    <ul className="mejorar-prompts__subbullets">
                      <li>
                        <p>
                          <strong>Corte total de cafeína al mediodía:</strong>{" "}
                          Incluso el café descafeinado conserva pequeñas
                          cantidades de cafeína y compuestos ácidos que
                          estimulan la secreción gástrica y fragmentan el sueño
                          ligero; limítalo estrictamente a la mañana.
                        </p>
                      </li>
                      <li>
                        <p>
                          <strong>Ancla circadiana:</strong> Mantén una hora
                          fija para despertar todos los días (incluidos los días
                          libres), incluso si dormiste poco; esto estabiliza la
                          presión de sueño para la noche siguiente mucho mejor
                          que intentar recuperar horas durmiendo hasta tarde.
                        </p>
                      </li>
                      <li>
                        <p>
                          <strong>Desactivación fisiológica nocturna:</strong>{" "}
                          Antes de dormir, dedica 5 minutos al &ldquo;suspiro
                          fisiológico&rdquo; (dos inhalaciones seguidas por la
                          nariz seguidas de una exhalación muy lenta por la
                          boca) para activar el nervio vago y reducir la
                          frecuencia cardíaca sin depender únicamente de la
                          sedación química.
                        </p>
                      </li>
                    </ul>
                  </li>
                  <li>
                    <p>
                      <strong>Evaluación gastroenterológica del sangrado:</strong>{" "}
                      Aunque la sangre roja brillante en heces duras suele
                      originarse en las hemorroides, todo sangrado rectal y
                      cambio sostenido en el calibre de las heces (heces
                      aplanadas) debe ser evaluado directamente por un
                      gastroenterólogo para confirmar el origen local con total
                      seguridad.
                    </p>
                  </li>
                </ul>
              </div>

              <div className="mejorar-prompts__turn">
                <span className="mejorar-prompts__turn-tag">
                  IA — integración de nuevo dato
                </span>

                <p>
                  Ese dato cambia el enfoque diagnóstico en el área digestiva y
                  es muy importante integrarlo. Que las heces aplanadas lleven{" "}
                  <strong>un par de años</strong> —más allá del cuadro agudo
                  post-antibiótico— junto con el antecedente de{" "}
                  <strong>hígado graso</strong> y un episodio previo de{" "}
                  <strong>
                    heces muy claras (acolia/hipocolia) con mala digestión de
                    grasas (esteatorrea)
                  </strong>
                  , añade tres piezas clave a tu guía clínica:
                </p>

                <h3>
                  1. Por qué importa la cronología de 2 años en las heces
                  aplanadas (Guías ACG / ASGE)
                </h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>
                        Diferenciar entre causa funcional y estructural:
                      </strong>{" "}
                      Un cambio en el calibre de las heces (heces finas o en
                      cinta) que lleva <strong>dos años</strong> de evolución no
                      puede atribuirse únicamente a los antibióticos recientes.
                      En el síndrome de intestino irritable (SII), el espasmo del
                      colon distal puede estrechar temporalmente las heces, pero
                      las guías de la{" "}
                      <em>
                        Sociedad Americana de Endoscopia Gastrointestinal (ASGE)
                      </em>{" "}
                      y el{" "}
                      <em>Colegio Americano de Gastroenterología (ACG)</em>{" "}
                      indican que{" "}
                      <strong>
                        toda alteración persistente en la forma de las heces
                        acompañada de sangrado rectal (aunque sea rojo brillante
                        por hemorroides) requiere una evaluación directa del
                        colon (colonoscopia o rectosigmoidoscopia)
                      </strong>{" "}
                      para descartar de forma definitiva pólipos, estenosis o
                      inflamación crónica en el tramo final del intestino.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>No atribuirlo todo a las hemorroides:</strong>{" "}
                      Las hemorroides internas grandes o un esfínter anal
                      hipertónico por estrés crónico pueden moldear las heces al
                      salir, pero confirmar visualmente que la mucosa del colon
                      está sana es la única forma de darte tranquilidad real.
                    </p>
                  </li>
                </ul>

                <h3>
                  2. El antecedente de hígado graso, heces claras y mala
                  absorción de grasas
                </h3>

                <ul className="mejorar-prompts__bullets">
                  <li>
                    <p>
                      <strong>Conexión hepatobiliar e intestinal:</strong> Haber
                      tenido heces muy pálidas (señal de menor paso de bilis
                      hacia el intestino) y dificultad para digerir grasas
                      indica que tu sistema{" "}
                      <strong>hepatobiliar y pancreático</strong> estuvo
                      sobrecargado. Aunque el color marrón normal ya regresó —lo
                      que confirma que el flujo biliar se restableció—, el
                      antecedente de hígado graso (MASLD/NAFLD) y la dieta
                      reciente alta en comida chatarra durante las horas extras
                      hacen que este eje siga siendo vulnerable.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Ajuste práctico en las grasas de la dieta:</strong>{" "}
                      Las grasas saturadas y frituras de la comida rápida no
                      solo retrasan el vaciamiento del estómago (empeorando tu
                      reflujo y gastritis), sino que requieren una descarga
                      intensa de bilis y enzimas pancreáticas que, si es
                      incompleta, fermenta en el colon generando{" "}
                      <strong>
                        distensión abdominal, gases y mucosidad
                      </strong>
                      . Priorizar grasas saludables en porciones pequeñas
                      (aguacate, aceite de oliva crudo, yema de huevo) protege
                      simultáneamente el hígado graso y evita la distensión.
                    </p>
                  </li>
                </ul>

                <h3>
                  3. Cómo se actualiza tu hoja de ruta médica con este dato
                </h3>

                <p>
                  Con esta información completa, las prioridades clínicas quedan
                  reordenadas así:
                </p>

                <ol className="mejorar-prompts__numbered">
                  <li>
                    <p>
                      <strong>
                        Estudio diagnóstico prioritario (Gastroenterología):
                      </strong>{" "}
                      Solicita una valoración presencial para realizar un{" "}
                      <strong>
                        perfil hepático completo con ecografía abdominal
                      </strong>{" "}
                      (para verificar el estado actual del hígado graso y las
                      vías biliares) y discutir la indicación de una{" "}
                      <strong>colonoscopia</strong> debido a los 2 años de heces
                      aplanadas más el sangrado ocasional.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>
                        Protección del hígado y la vesícula en el día a día:
                      </strong>{" "}
                      La combinación de{" "}
                      <strong>
                        entrenamiento de fuerza + reducir ultraprocesados y
                        azúcares
                      </strong>{" "}
                      es el tratamiento estándar de primera línea más efectivo
                      según la{" "}
                      <em>
                        Asociación Americana para el Estudio de las Enfermedades
                        Hepáticas (AASLD)
                      </em>{" "}
                      para revertir el hígado graso.
                    </p>
                  </li>
                  <li>
                    <p>
                      <strong>Mantenimiento de las pautas previas:</strong> Se
                      mantienen firmes las recomendaciones de{" "}
                      <strong>
                        modificar las cargas y evitar la maniobra de Valsalva
                      </strong>{" "}
                      en el gimnasio por la hernia umbilical irreductible, el
                      uso de <strong>psyllium con tus 3 litros de agua</strong>{" "}
                      para regular la consistencia de las heces sin pujar, y la{" "}
                      <strong>
                        revisión psiquiátrica gradual de los 4 mg de alprazolam
                      </strong>{" "}
                      para recuperar la arquitectura profunda del sueño.
                    </p>
                  </li>
                </ol>
              </div>

              <div className="mejorar-prompts__turn mejorar-prompts__turn--user">
                <span className="mejorar-prompts__turn-tag">
                  Mi indicación
                </span>

                <p>Actualiza la guía a partir de esto.</p>
              </div>
            </div>
          </details>
        </div>
      </section>

      <section className="mejorar-prompts__card">
        <h2>
          5. Respuesta definitiva de la IA (guía actualizada e integrada):
        </h2>

        <div className="mejorar-prompts__article">
          <p>
            Aquí tienes tu{" "}
            <strong>guía de salud actualizada e integrada</strong>, consolidando
            todos tus antecedentes médicos, el historial de 2 años de heces
            aplanadas, el antecedente de hígado graso y mala digestión de
            grasas, tus medicamentos actuales y tu contexto de entrenamiento y
            estrés laboral, respaldada por guías clínicas oficiales (
            <strong>ACG, ASGE, WGO, AASLD, EHS, APA y NICE</strong>).
          </p>

          <hr className="mejorar-prompts__divider" />

          <h3>1. Evaluaciones médicas prioritarias (Estudios clave)</h3>

          <p>
            Antes de asumir que todo es funcional o secundario al estrés, hay
            tres puntos que requieren confirmación presencial por especialistas:
          </p>

          <ul className="mejorar-prompts__bullets">
            <li>
              <p>
                <strong>
                  Gastroenterología (Prioridad alta — Guías ACG / ASGE):
                </strong>
              </p>
              <ul className="mejorar-prompts__subbullets">
                <li>
                  <p>
                    <strong>Colonoscopia o rectosigmoidoscopia:</strong> Un
                    historial de <strong>2 años con heces aplanadas</strong>{" "}
                    sumado a rastros ocasionales de sangre roja brillante no
                    debe atribuirse solo a las hemorroides ni a los antibióticos
                    recientes. Las guías oficiales recomiendan visualizar
                    directamente el colon distal para descartar pólipos,
                    inflamación crónica o estrecheces, y confirmar que la causa
                    sea únicamente hipertonía del esfínter o espasmo por colon
                    irritable.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>
                      Perfil hepático y ecografía abdominal (Guías AASLD):
                    </strong>{" "}
                    Dado tu antecedente de <strong>hígado graso</strong> y el
                    episodio pasado de heces muy pálidas con mala absorción de
                    grasas, conviene verificar el estado actual del hígado y la
                    vesícula biliar, especialmente tras periodos recientes de
                    comida ultraprocesada.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Examen seriado de heces (3 muestras):</strong> Si
                    persiste la duda de parasitosis residual tras el ciclo de
                    metronidazol, este estudio lo aclara sin volver a tomar
                    antibióticos empíricos.
                  </p>
                </li>
              </ul>
            </li>
            <li>
              <p>
                <strong>Cirugía General (Guías EHS):</strong> Valoración
                programada de tu{" "}
                <strong>hernia umbilical irreductible</strong> (que no se oculta
                al acostarte). Aunque hoy no duela y solo genere presión,
                requiere seguimiento para evitar complicaciones.{" "}
                <em>
                  Acude a urgencias de inmediato si aparece dolor punzante en el
                  ombligo, endurecimiento repentino del bulto, enrojecimiento o
                  náuseas.
                </em>
              </p>
            </li>
            <li>
              <p>
                <strong>Psiquiatría (Guías APA / NICE):</strong> Revisión del
                ajuste reciente a <strong>4 mg diarios de alprazolam</strong>{" "}
                (2 mg LP en la mañana + 2 mg en la noche) junto con tus{" "}
                <strong>20 mg de escitalopram</strong>. Las dosis altas de
                alprazolam generan tolerancia rápida, fragmentan el sueño
                profundo (aumentando la fatiga diurna) y producen ansiedad de
                rebote.{" "}
                <strong>
                  Nunca reduzcas ni suspendas el alprazolam de golpe
                </strong>
                ; coordina con tu médico un ajuste gradual en cuanto la
                situación laboral se estabilice.
              </p>
            </li>
          </ul>

          <hr className="mejorar-prompts__divider" />

          <h3>2. Gimnasio, hernia umbilical y cuidado hemorroidal</h3>

          <p>
            Entrenar 5 días a la semana es uno de tus mejores protectores contra
            la depresión y el tratamiento más efectivo para revertir el hígado
            graso, pero debes adaptar la técnica a tu realidad anatómica actual:
          </p>

          <ul className="mejorar-prompts__bullets">
            <li>
              <p>
                <strong>
                  Elimina la maniobra de Valsalva y las cargas máximas (Guías
                  EHS):
                </strong>{" "}
                Aguantar la respiración al levantar pesado (como en el peso
                muerto máximo) y hacer abdominales tradicionales disparan la
                presión dentro del abdomen, empujando tejido hacia la hernia
                umbilical, forzando ácido hacia el esófago y congestionando las
                hemorroides.
              </p>
              <ul className="mejorar-prompts__subbullets">
                <li>
                  <p>
                    <strong>Ajuste práctico:</strong> Mantén tus 5 días usando
                    cargas moderadas (series de{" "}
                    <strong>12 a 15 repeticiones controladas</strong> sin llegar
                    al fallo muscular),{" "}
                    <strong>exhala siempre durante el esfuerzo</strong> y
                    sustituye los abdominales de flexión por trabajo postural
                    suave sin presión intraabdominal.
                  </p>
                </li>
              </ul>
            </li>
            <li>
              <p>
                <strong>Mecánica evacuatoria sin esfuerzo (Guías ACG):</strong>{" "}
                Coloca un banquito bajo los pies al sentarte en el inodoro para
                elevar las rodillas (posición en cuclillas); esto relaja el
                suelo pélvico y permite evacuar sin pujar. Limita el tiempo
                sentado a 3-5 minutos y usa baños de asiento con agua tibia
                (10-15 min) si hay inflamación anal.
              </p>
            </li>
          </ul>

          <hr className="mejorar-prompts__divider" />

          <h3>3. Nutrición, recuperación de microbiota e hígado graso</h3>

          <p>
            La secuencia de 15 días de antibióticos (azitromicina +
            metronidazol + ciprofloxacina), el estrés agudo y la comida rápida
            en horas extras explican la distensión actual, la mucosidad y la
            sobrecarga hepática.
          </p>

          <ul className="mejorar-prompts__bullets">
            <li>
              <p>
                <strong>
                  Fibra soluble con tus 3 litros de agua (Guías ACG):
                </strong>{" "}
                Incorpora <strong>psyllium (ispaghula)</strong> de forma
                gradual. A diferencia de la fibra insoluble, forma un gel suave
                que da volumen y consistencia normal a las heces sin irritar el
                colon ni provocar gases excesivos. Mantén tu excelente hábito de
                tomar 3 litros de agua al día.
              </p>
            </li>
            <li>
              <p>
                <strong>
                  Restauración intestinal post-antibióticos (Guías WGO):
                </strong>{" "}
                Apoya tu flora intestinal con probióticos respaldados para
                disbiosis post-antibiótica (<em>Saccharomyces boulardii</em> o{" "}
                <em>Lactobacillus rhamnosus GG</em>) durante 4 semanas.
              </p>
            </li>
            <li>
              <p>
                <strong>
                  Protección simultánea de hígado graso, gastritis y reflujo
                  (Guías AASLD / ACG):
                </strong>
              </p>
              <ul className="mejorar-prompts__subbullets">
                <li>
                  <p>
                    <strong>Grasas y ultraprocesados:</strong> Las frituras y
                    comida chatarra retrasan el vaciamiento del estómago
                    (empeorando el reflujo), exigen una descarga biliar pesada
                    que distiende el colon y alimentan el hígado graso. Lleva al
                    trabajo opciones económicas y suaves para tu digestión:
                    avena cocida, cambur/banano maduro, arroz blanco, pollo a la
                    plancha, huevos cocidos o aguacate en porciones moderadas.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Esomeprazol y horarios:</strong> Tómalo
                    estrictamente{" "}
                    <strong>30 a 45 minutos antes del desayuno</strong> (en
                    ayunas) y por un tiempo acotado según indicación médica (4 a
                    8 semanas), ya que prolongarlo sin necesidad favorece la
                    distensión intestinal. Deja pasar{" "}
                    <strong>2.5 a 3 horas</strong> entre la cena y acostarte.
                  </p>
                </li>
                <li>
                  <p>
                    <strong>Tabaco y café:</strong> Sostén firme tu logro de
                    haber dejado de fumar (la nicotina abre el esfínter
                    esofágico y empeora la gastritis). Restringe el café
                    descafeinado solo a la mañana, ya que sus ácidos y trazas de
                    cafeína aún estimulan el estómago y alteran el sueño
                    nocturno.
                  </p>
                </li>
              </ul>
            </li>
          </ul>

          <hr className="mejorar-prompts__divider" />

          <h3>
            4. Sueño y regulación del sistema nervioso bajo estrés crónico
          </h3>

          <p>
            Enfrentar la pérdida del empleo, la vivienda y jornadas explotadoras
            activa de forma constante el <strong>eje intestino-cerebro</strong>,
            aumentando la sensibilidad al dolor abdominal y la distensión.
          </p>

          <ul className="mejorar-prompts__bullets">
            <li>
              <p>
                <strong>Ancla circadiana (Estándar TCC-I):</strong> Mantén una
                hora fija para despertar todos los días —incluso si dormiste
                pocas horas— para consolidar la presión natural de sueño en la
                noche siguiente.
              </p>
            </li>
            <li>
              <p>
                <strong>Desactivación fisiológica antes de dormir:</strong>{" "}
                Dedica 5 minutos en la cama al{" "}
                <strong>suspiro fisiológico</strong> (dos inhalaciones seguidas
                por la nariz seguidas de una exhalación lenta y larga por la
                boca) para activar el nervio vago y bajar las pulsaciones sin
                depender únicamente de la sedación farmacológica.
              </p>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
