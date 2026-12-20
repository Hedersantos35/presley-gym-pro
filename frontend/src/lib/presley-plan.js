// Presley Gym Pro: o treino do Elvis (Seg a Sex), carregado num perfil novo.
// Cada linha: [id do exercício no catálogo, séries, reps mín, reps máx, descanso em segundos].
// Os ids vêm de catalogue/exercises (o nome em pt-BR aparece no app).
import { uid } from './format.ts'

const PLAN = [
  [1, 'Seg · Quadríceps + Peito', 'legs', [
    ['5516', 3, 8, 10, 90],   // Agachamento hack (máquina)
    ['0585', 3, 12, 15, 60],  // Cadeira extensora
    ['0025', 3, 8, 10, 90],   // Supino reto com barra
    ['0861', 3, 10, 12, 75],  // Remada baixa (cabo)
    ['0031', 3, 10, 12, 60],  // Rosca direta
    ['0605', 3, 12, 15, 60],  // Panturrilha em pé
    ['0175', 2, 15, 15, 45],  // Abdominal na polia (ajoelhado)
  ]],
  [2, 'Ter · Posteriores + Braços', 'legs', [
    ['0432', 3, 8, 10, 120],  // Stiff com halteres
    ['0586', 3, 10, 12, 60],  // Mesa flexora
    ['0314', 3, 10, 12, 90],  // Supino inclinado com halteres
    ['2330', 3, 10, 12, 75],  // Puxada frontal
    ['0200', 3, 10, 12, 60],  // Tríceps corda
    ['0313', 3, 10, 12, 60],  // Rosca martelo
    ['0594', 3, 15, 20, 60],  // Panturrilha sentada
  ]],
  [3, 'Qua · Peito + Costas + Ombros', 'barbell', [
    ['0739', 3, 10, 12, 90],  // Leg press 45°
    ['0599', 2, 12, 15, 60],  // Cadeira flexora
    ['0577', 3, 10, 12, 90],  // Supino máquina
    ['1350', 3, 10, 12, 75],  // Remada articulada (máquina)
    ['0334', 3, 12, 15, 60],  // Elevação lateral
    ['2188', 2, 10, 12, 60],  // Tríceps francês (sentado com halter)
    ['0372', 2, 10, 12, 60],  // Rosca Scott
  ]],
  [4, 'Qui · Quadríceps + Posteriores', 'legs', [
    ['5516', 3, 10, 12, 90],  // Agachamento hack (máquina)
    ['0585', 2, 12, 15, 60],  // Cadeira extensora
    ['0586', 3, 10, 12, 60],  // Mesa flexora
    ['1299', 3, 10, 12, 90],  // Supino inclinado máquina
    ['7583', 3, 10, 12, 75],  // Puxada neutra
    ['0031', 2, 10, 12, 60],  // Rosca direta
    ['1391', 3, 15, 20, 60],  // Panturrilha no leg press
  ]],
  [5, 'Sex · Peito + Braços', 'dumbbell', [
    ['0739', 2, 12, 15, 90],  // Leg press 45°
    ['0599', 2, 12, 15, 60],  // Cadeira flexora
    ['0289', 3, 10, 12, 90],  // Supino reto com halteres
    ['1030', 2, 12, 15, 60],  // Crucifixo na máquina (peck deck)
    ['0861', 2, 10, 12, 75],  // Remada baixa
    ['0200', 3, 10, 12, 60],  // Tríceps corda
    ['0285', 3, 10, 12, 60],  // Rosca alternada
    ['1163', 2, 15, 15, 45],  // Abdominal infra (elevação de pernas deitado)
  ]],
]

const slot = ([id, sets, min, max, rest]) => {
  const s = { id, sets, reps: max, weight: 0, restSec: rest }
  if (min < max) s.repsMin = min
  return s
}

/** Writes the plan into a fresh state: the five routines, Monday to Friday. */
export function seedPresleyPlan(s) {
  s.routines = PLAN.map(([, name, emoji, list]) => ({ id: uid(), name, emoji, ex: list.map(slot) }))
  s.week = {}
  PLAN.forEach(([day], i) => { s.week[day] = [s.routines[i].id] })
  return s
}

export const PRESLEY_PLAN = PLAN
