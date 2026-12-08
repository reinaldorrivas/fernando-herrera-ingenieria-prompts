import type { ExerciseModule } from "../../types/exercise";
import { FormatosSalida } from "./FormatosSalida";

export const formatosSalidaExercise: ExerciseModule = {
  id: "04-formatos-de-salida",
  number: "04",
  title: "Formatos de salida",
  description:
    "Prompt estructurado en PDF/Markdown e iteración con preguntas pertinentes hasta una comparativa técnica personalizada a tres bandas.",
  Component: FormatosSalida,
};
