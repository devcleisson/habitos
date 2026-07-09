import { useLocalStorage } from "./hooks/useLocalStorage";
import { HabitForm } from "./components/HabitForm";
import { HabitCard } from "./components/HabitCard";
import "./App.css";

export default function App() {
  const [habits, setHabits] = useLocalStorage("habitos:lista", []);

  function handleAdd(habit) {
    setHabits((prev) => [...prev, habit]);
  }

  function handleRemove(id) {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  }

  function handleToggleDia(habitId, dia) {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;

        const jaTinha = h.diasConcluidos.includes(dia);
        const diasConcluidos = jaTinha
          ? h.diasConcluidos.filter((d) => d !== dia)
          : [...h.diasConcluidos, dia];

        return { ...h, diasConcluidos };
      })
    );
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <span className="eyebrow">Constância dia após dia</span>
        <h1>Raízes</h1>
        <p className="subtitle">
          Cadastre seus hábitos e acompanhe sua sequência de dias, um de cada vez.
        </p>
      </header>

      <section className="panel">
        <HabitForm onAdd={handleAdd} />
      </section>

      {habits.length === 0 ? (
        <p className="empty-state">
          Nenhum hábito cadastrado ainda. Adicione o primeiro acima para começar a construir sua sequência.
        </p>
      ) : (
        <div className="habits-list">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggleDia={handleToggleDia}
              onRemove={handleRemove}
            />
          ))}
        </div>
      )}

      <footer className="app-footer">
        <p>Seus dados ficam salvos apenas neste navegador.</p>
      </footer>
    </div>
  );
}
