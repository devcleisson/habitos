import { useState } from "react";
import { HABIT_COLORS } from "../habitColors";

export function HabitForm({ onAdd }) {
  const [nome, setNome] = useState("");
  const [cor, setCor] = useState(HABIT_COLORS[0].id);

  function handleSubmit(e) {
    e.preventDefault();
    if (!nome.trim()) return;

    onAdd({
      id: crypto.randomUUID(),
      nome: nome.trim(),
      cor,
      diasConcluidos: [],
    });

    setNome("");
  }

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Novo hábito (ex: Beber água, Ler 10 páginas...)"
      />

      <div className="color-picker">
        {HABIT_COLORS.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`color-dot ${cor === c.id ? "color-dot--selected" : ""}`}
            style={{ backgroundColor: c.hex }}
            onClick={() => setCor(c.id)}
            aria-label={`Cor ${c.label}`}
            title={c.label}
          />
        ))}
      </div>

      <button type="submit" className="add-habit-button">
        Adicionar
      </button>
    </form>
  );
}
