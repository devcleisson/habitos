import { HeatmapGrid } from "./HeatmapGrid";
import { calcularStreak, todayKey } from "../dateUtils";
import { HABIT_COLORS } from "../habitColors";

export function HabitCard({ habit, onToggleDia, onRemove }) {
  const streak = calcularStreak(habit.diasConcluidos);
  const corHex = HABIT_COLORS.find((c) => c.id === habit.cor)?.hex ?? "#7C9473";
  const concluidoHoje = habit.diasConcluidos.includes(todayKey());

  return (
    <div className="habit-card">
      <div className="habit-card__header">
        <div className="habit-card__title-row">
          <span className="habit-card__dot" style={{ backgroundColor: corHex }} />
          <h2>{habit.nome}</h2>
        </div>

        <div className="habit-card__actions">
          <span className="streak-badge">
            🔥 {streak} {streak === 1 ? "dia" : "dias"}
          </span>
          <button
            type="button"
            className="remove-habit-button"
            onClick={() => onRemove(habit.id)}
            aria-label={`Remover hábito ${habit.nome}`}
            title="Remover hábito"
          >
            ×
          </button>
        </div>
      </div>

      <button
        type="button"
        className={`today-toggle ${concluidoHoje ? "today-toggle--done" : ""}`}
        onClick={() => onToggleDia(habit.id, todayKey())}
      >
        {concluidoHoje ? "✓ Feito hoje" : "Marcar como feito hoje"}
      </button>

      <HeatmapGrid
        diasConcluidos={habit.diasConcluidos}
        cor={corHex}
        onToggleDia={(dia) => onToggleDia(habit.id, dia)}
      />
    </div>
  );
}
