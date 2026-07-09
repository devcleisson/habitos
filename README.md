# 🌱 Raízes — Rastreador de Hábitos

Aplicação para cadastrar hábitos, marcar os dias em que foram cumpridos e acompanhar a sequência (streak) de dias consecutivos — com um mapa de calor visual inspirado no gráfico de contribuições do GitHub.

## Funcionalidades

- Cadastro de hábitos com nome e cor personalizada
- Marcar/desmarcar qualquer dia dos últimos 70 dias diretamente no mapa de calor
- Botão rápido para marcar "feito hoje"
- Cálculo automático da sequência atual de dias consecutivos (streak)
- Dados salvos no navegador (localStorage) — persistem entre sessões
- Remoção de hábitos

## Tecnologias

- React 19 (com Vite)
- Hook customizado (`useLocalStorage`) para persistência de dados
- Lógica própria de manipulação de datas (sem biblioteca externa como `date-fns` ou `dayjs`)

## Como rodar o projeto

```bash
git clone https://github.com/devcleisson/rastreador-habitos.git
cd rastreador-habitos
npm install
npm run dev
```

Acesse `http://localhost:5173`.

## Estrutura do projeto

```
rastreador-habitos/
├── src/
│   ├── components/
│   │   ├── HabitForm.jsx     # Formulário de novo hábito
│   │   ├── HabitCard.jsx     # Card de um hábito (streak + heatmap)
│   │   └── HeatmapGrid.jsx   # Mapa de calor dos últimos 70 dias
│   ├── hooks/
│   │   └── useLocalStorage.js
│   ├── dateUtils.js          # Funções de data e cálculo de streak
│   ├── habitColors.js        # Paleta de cores disponíveis
│   ├── App.jsx
│   └── App.css
```

## Decisões técnicas

- **Datas como strings "YYYY-MM-DD"**: em vez de comparar objetos `Date` diretamente (o que traz dor de cabeça de fuso-horário), cada dia é representado como uma string fixa. Isso simplifica comparação, armazenamento e evita bugs de "off-by-one" comuns ao lidar com datas em JavaScript.
- **Streak calculado sob demanda**: em vez de guardar um contador de sequência salvo no estado (que pode ficar dessincronizado), o streak é recalculado a partir da lista de dias concluídos toda vez que o componente renderiza — sempre reflete a realidade dos dados.
- **Heatmap com 70 dias em colunas de 7**: mesma lógica visual usada pelo GitHub no gráfico de contribuições, implementada do zero.

## Autor

José Cleisson Barreto de Oliveira — [GitHub](https://github.com/devcleisson) | [LinkedIn](https://www.linkedin.com/in/josé-cleisson-9576b622b/)
