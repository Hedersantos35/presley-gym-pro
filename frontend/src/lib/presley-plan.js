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

// Rotina 2: corpo inteiro todo dia, na pegada do protocolo de 3 treinos (aquecimento, abdômen,
// perna, costas, peito, ombro/braço, cardio, 3 séries e descanso curto), esticado para 5 dias:
// cada músculo 2 vezes ou mais na semana, posterior de coxa e glúteo que faltavam, ombro completo.
// Linhas com tempo: ['T', id, séries, segundos, descanso].
const PLAN2 = [
  [1, 'R2 Seg · Corpo inteiro A', 'figureStrength', [
    ['T', '0798', 1, 300, 0],     // Aquecimento: bicicleta 5 min
    ['1452', 3, 15, 15, 45],      // Abdominal crunch na máquina
    ['3281', 3, 10, 12, 75],      // Agachamento no smith
    ['0586', 3, 10, 12, 50],      // Mesa flexora
    ['2330', 3, 10, 12, 60],      // Puxada frontal aberta
    ['0289', 3, 10, 12, 60],      // Supino reto com halteres
    ['0334', 3, 12, 15, 50],      // Elevação lateral
    ['0031', 3, 10, 12, 50],      // Rosca direta com barra
    ['T', '3666', 1, 900, 0],     // Cardio: esteira inclinada 15 min
  ]],
  [2, 'R2 Ter · Corpo inteiro B', 'figureStrength', [
    ['T', '2259', 1, 300, 0],     // Aquecimento: esteira 5 min
    ['T', '0463', 3, 30, 45],     // Prancha abdominal 30 s
    ['0739', 3, 10, 12, 75],      // Leg press
    ['0432', 3, 10, 12, 75],      // Stiff com halteres
    ['0861', 3, 10, 12, 60],      // Remada baixa com triângulo
    ['1299', 3, 10, 12, 60],      // Supino inclinado na máquina
    ['0200', 3, 12, 12, 50],      // Tríceps corda no pulley
    ['1391', 3, 15, 15, 50],      // Panturrilha no leg press
    ['T', '2141', 1, 900, 0],     // Cardio: elíptico 15 min
  ]],
  [3, 'R2 Qua · Corpo inteiro C', 'figureStrength', [
    ['T', '0798', 1, 300, 0],     // Aquecimento: bicicleta 5 min
    ['1163', 3, 15, 20, 45],      // Abdominal deitado com elevação de pernas
    ['2290', 3, 10, 12, 60],      // Agachamento unilateral (búlgaro) com halteres
    ['0599', 3, 12, 12, 50],      // Cadeira flexora
    ['7583', 3, 10, 12, 60],      // Puxada frontal fechada (neutra)
    ['1030', 3, 12, 12, 50],      // Crucifixo na máquina
    ['1454', 3, 10, 12, 60],      // Desenvolvimento na máquina
    ['0351', 3, 12, 12, 50],      // Tríceps testa com halter
    ['T', '2138', 1, 900, 0],     // Cardio: bicicleta 15 min
  ]],
  [4, 'R2 Qui · Corpo inteiro D', 'figureStrength', [
    ['T', '2259', 1, 300, 0],     // Aquecimento: esteira 5 min
    ['1452', 3, 15, 15, 45],      // Abdominal crunch na máquina
    ['0585', 3, 12, 15, 50],      // Cadeira extensora
    ['1060', 3, 10, 12, 75],      // Elevação pélvica
    ['1350', 3, 10, 12, 60],      // Remada articulada
    ['0025', 3, 8, 10, 90],       // Supino reto com barra
    ['0334', 3, 12, 15, 50],      // Elevação lateral
    ['0313', 3, 12, 12, 50],      // Rosca martelo
    ['T', '3666', 1, 900, 0],     // Cardio: esteira inclinada 15 min
  ]],
  [5, 'R2 Sex · Corpo inteiro E', 'figureStrength', [
    ['T', '0798', 1, 300, 0],     // Aquecimento: bicicleta 5 min
    ['T', '0463', 3, 40, 45],     // Prancha abdominal 40 s
    ['0739', 3, 10, 12, 75],      // Leg press
    ['0586', 3, 10, 12, 50],      // Mesa flexora
    ['2330', 3, 10, 12, 60],      // Puxada frontal aberta
    ['0314', 3, 10, 12, 60],      // Supino inclinado com halteres
    ['0602', 3, 12, 15, 50],      // Crucifixo invertido na máquina (ombro de trás)
    ['0594', 3, 15, 20, 50],      // Panturrilha sentada
    ['T', '2141', 1, 900, 0],     // Cardio: elíptico 15 min
  ]],
]

// Rotina 3: o programa do Júlio Balestrin (Intermediário 1 e 2) adaptado para 5 dias de ~1h10:
// perna 2x (frente e posterior), peito e costas 2x (um dia pesado, um leve no fim da semana),
// no máximo 7 exercícios e ~20 séries por dia. Descanso como no programa: 2 min nos grandes,
// 1 min nos isolados. Cardio de 15 a 20 min no fim.
const PLAN3 = [
  [1, 'R3 Seg · Pernas A (quadríceps e glúteo)', 'legs', [
    ['T', '2259', 1, 300, 0],     // Aquecimento na esteira 5 min
    ['3281', 4, 10, 12, 120],     // Agachamento no smith
    ['0739', 4, 10, 15, 120],     // Leg press, pés paralelos
    ['0585', 3, 12, 15, 60],      // Cadeira extensora
    ['1060', 4, 10, 12, 90],      // Elevação pélvica com barra
    ['0605', 4, 15, 15, 60],      // Panturrilha em pé
    ['0274', 3, 20, 20, 45],      // Abdominal crunch
    ['T', '3666', 1, 900, 0],     // Cardio 15 min
  ]],
  [2, 'R3 Ter · Peito e Tríceps', 'barbell', [
    ['0319', 3, 12, 15, 60],      // Crucifixo inclinado com halteres
    ['0314', 4, 10, 12, 90],      // Supino inclinado com halteres
    ['0748', 4, 10, 12, 90],      // Supino reto no smith
    ['0188', 3, 15, 15, 60],      // Cross over
    ['0200', 3, 12, 15, 60],      // Tríceps pulley corda
    ['5873', 3, 12, 12, 60],      // Tríceps testa com barra W
    ['T', '0463', 3, 60, 60],     // Prancha 1 min
    ['T', '3666', 1, 1200, 0],    // Cardio 20 min
  ]],
  [3, 'R3 Qua · Costas e Lombar', 'pullup', [
    ['0652', 4, 8, 10, 120],      // Barra fixa (ou puxada alta aberta, se não completar)
    ['0027', 4, 10, 12, 90],      // Remada curvada pronada
    ['7583', 3, 10, 12, 75],      // Puxador alto com triângulo
    ['0292', 3, 12, 12, 60],      // Remada unilateral com halter
    ['0032', 3, 8, 10, 120],      // Levantamento terra
    ['5813', 3, 15, 20, 60],      // Hiperextensão lombar
    ['T', '3666', 1, 1200, 0],    // Cardio 20 min
  ]],
  [4, 'R3 Qui · Pernas B (posterior e glúteo)', 'legs', [
    ['T', '2259', 1, 300, 0],     // Aquecimento na esteira 5 min
    ['1543', 4, 10, 12, 120],     // Stiff com barra
    ['0586', 4, 12, 15, 60],      // Mesa flexora
    ['0768', 3, 12, 12, 90],      // Avanço no smith (cada perna)
    ['0599', 3, 15, 20, 60],      // Cadeira flexora
    ['0594', 4, 15, 20, 45],      // Panturrilha sentado
    ['1163', 3, 15, 15, 45],      // Abdominal inferior
    ['T', '3666', 1, 900, 0],     // Cardio 15 min
  ]],
  [5, 'R3 Sex · Ombro, Bíceps e Peito/Costas leve', 'dumbbell', [
    ['0334', 4, 12, 15, 60],      // Elevação lateral com halteres
    ['0405', 4, 10, 12, 90],      // Desenvolvimento sentado com halteres
    ['0602', 3, 12, 15, 60],      // Crucifixo inverso na máquina
    ['0577', 3, 12, 12, 60],      // Supino na máquina (leve, 2 de reserva)
    ['0861', 3, 12, 12, 60],      // Remada baixa com triângulo (leve, 2 de reserva)
    ['0447', 3, 10, 12, 60],      // Rosca direta com barra W
    ['0592', 3, 12, 12, 60],      // Rosca scott na máquina
    ['T', '3666', 1, 1200, 0],    // Cardio 20 min
  ]],
]

const R1_ID = 'presley-r1'
const R2_ID = 'presley-r2'
const R3_ID = 'presley-r3'

const slot = row => {
  if (row[0] === 'T') {
    const [, id, sets, sec, rest] = row
    const s = { id, sets, sec, weight: 0 }
    if (rest) s.restSec = rest
    return s
  }
  const [id, sets, min, max, rest] = row
  const s = { id, sets, reps: max, weight: 0, restSec: rest }
  if (min < max) s.repsMin = min
  return s
}

const makeRoutines = plan => plan.map(([, name, emoji, list]) => ({ id: uid(), name, emoji, ex: list.map(slot) }))
const daysOf = (plan, routines) => Object.fromEntries(plan.map(([day], i) => [String(day), [routines[i].id]]))
const programme = (id, name, days) => ({ id, name, at: Date.now(), weeks: Array.from({ length: 16 }, () => ({})), days })

/** Writes the plan into a fresh state: Rotina 1 on Monday to Friday, Rotina 2 ready as a programme. */
export function seedPresleyPlan(s) {
  const r1 = makeRoutines(PLAN)
  s.routines = r1
  s.week = daysOf(PLAN, r1)
  ensurePresleyPlan2(s)
  ensurePresleyPlan3(s)
  return s
}

/**
 * Adds Rotina 2 (its routines) and the two programmes to switch between them, once. Safe to run on
 * every boot: a copy that already has Rotina 2 is left alone. Rotina 1's programme is built from
 * the routines that still carry Rotina 1's names.
 */
export function ensurePresleyPlan2(s) {
  if (s.programmes && s.programmes[R2_ID]) return false
  const r2 = makeRoutines(PLAN2)
  s.routines = [...(s.routines || []), ...r2]
  const progs = { ...(s.programmes || {}) }
  progs[R2_ID] = programme(R2_ID, 'Rotina 2 · Corpo inteiro 5x', daysOf(PLAN2, r2))
  const byName = new Map((s.routines || []).map(r => [r.name, r.id]))
  const r1days = {}
  for (const [day, name] of PLAN) if (byName.has(name)) r1days[String(day)] = [byName.get(name)]
  if (Object.keys(r1days).length) progs[R1_ID] = programme(R1_ID, 'Rotina 1 · Treino do Elvis', r1days)
  s.programmes = progs
  return true
}

/** Adds Rotina 3 (the adapted Balestrin programme) once, next to Rotina 1 and 2. */
export function ensurePresleyPlan3(s) {
  if (s.programmes && s.programmes[R3_ID]) return false
  const r3 = makeRoutines(PLAN3)
  s.routines = [...(s.routines || []), ...r3]
  s.programmes = { ...(s.programmes || {}), [R3_ID]: programme(R3_ID, 'Rotina 3 · Balestrin adaptado', daysOf(PLAN3, r3)) }
  return true
}

export const PRESLEY_PLAN = PLAN
export const PRESLEY_PLAN3 = PLAN3
export const PRESLEY_PLAN2 = PLAN2
