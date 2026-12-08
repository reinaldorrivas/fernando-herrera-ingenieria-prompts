import type { ExerciseModule } from "../types/exercise";
import { completarSecuenciasExercise } from "./01-completar-secuencias";
import { crearReservacionExercise } from "./02-crear-reservacion";
import { mejorarPromptsExercise } from "./03-mejorar-prompts";
import { formatosSalidaExercise } from "./04-formatos-de-salida";

export const exercises: readonly ExerciseModule[] = [
  completarSecuenciasExercise,
  crearReservacionExercise,
  mejorarPromptsExercise,
  formatosSalidaExercise,
];

export function findExerciseById(id: string): ExerciseModule | undefined {
  return exercises.find((exercise) => exercise.id === id);
}
