// Todas as datas são representadas como string "YYYY-MM-DD" (chave estável,
// sem depender de fuso-horário/hora, já que só nos importa o dia).

export function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function todayKey() {
  return formatDateKey(new Date());
}

// Retorna um array com as últimas `dias` datas (string "YYYY-MM-DD"),
// da mais antiga para a mais recente (a última posição é sempre hoje).
export function ultimosDias(dias) {
  const resultado = [];
  const hoje = new Date();

  for (let i = dias - 1; i >= 0; i--) {
    const data = new Date(hoje);
    data.setDate(hoje.getDate() - i);
    resultado.push(formatDateKey(data));
  }

  return resultado;
}

// Calcula a sequência atual de dias consecutivos concluídos, contando
// de trás pra frente a partir de hoje. Para no primeiro dia sem marcação.
export function calcularStreak(diasConcluidos) {
  const set = new Set(diasConcluidos);
  let streak = 0;
  const hoje = new Date();

  for (let i = 0; i < 3650; i++) {
    const data = new Date(hoje);
    data.setDate(hoje.getDate() - i);
    const chave = formatDateKey(data);

    if (set.has(chave)) {
      streak++;
    } else {
      break;
    }
  }

  return streak;
}
