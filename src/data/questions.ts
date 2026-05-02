export type QuizQuestion = {
  text: string;
  answers: string[];
  correctAnswer: string;
};

export const questions: QuizQuestion[] = [
  {
    text: "Which lifecycle hook runs after the component has rendered?",
    answers: ["beforeCreate", "created", "mounted", "beforeMount"],
    correctAnswer: "mounted",
  },
  {
    text: "Which directive is used to conditionally render an element?",
    answers: ["v-if", "v-for", "v-on", "v-model"],
    correctAnswer: "v-if",
  },
  {
    text: "How do you bind a class dynamically in Vue?",
    answers: [":class", "v-class", "class:", "v-style"],
    correctAnswer: ":class",
  },
  {
    text: "Which file typically bootstraps a Vue 3 app created with Vite?",
    answers: ["App.vue", "main.ts", "index.html", "router.ts"],
    correctAnswer: "main.ts",
  },
  {
    text: "Which directive listens to DOM events?",
    answers: ["v-on", "v-bind", "v-slot", "v-text"],
    correctAnswer: "v-on",
  },
];
