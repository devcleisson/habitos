import { ultimosDias, todayKey } from "../dateUtils";

const TOTAL_DIAS = 70; // 10 semanas

// Agrupa os últimos 70 dias em colunas de 7 (cada coluna = 1 semana),
// da semana mais antiga (esquerda) para a mais recente (direita) —
// mesma lógica visual do gráfico de contribuições do GitHub.
function agruparEmSemanas(dias) {
  const semanas = [];
  for (let i = 0; i < dias.length; i += 7) {
    semanas.push(dias.slice(i, i + 7));
  }
  return semanas;
}

export function HeatmapGrid({ diasConcluidos, cor, onToggleDia }) {
  const dias = ultimosDias(TOTAL_DIAS);
  const semanas = agruparEmSemanas(dias);
  const concluidosSet = new Set(diasConcluidos);
  const hoje = todayKey();

  return (
    <div className="heatmap" role="grid" aria-label="Histórico dos últimos 70 dias">
      {semanas.map((semana, i) => (
        <div className="heatmap__semana" key={i}>
          {semana.map((dia) => {
            const concluido = concluidosSet.has(dia);
            return (
              <button
                key={dia}
                type="button"
                className={`heatmap__dia ${dia === hoje ? "heatmap__dia--hoje" : ""}`}
                style={{ backgroundColor: concluido ? cor : undefined }}
                onClick={() => onToggleDia(dia)}
                title={dia}
                aria-label={`${dia}${concluido ? ", concluído" : ", não concluído"}`}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
