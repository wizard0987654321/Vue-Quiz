<script setup lang="ts">
import { computed, ref } from "vue";
import Answer from "../components/Answer.vue";
import Question from "../components/Question.vue";
import { questions } from "../data/questions";

const currentIndex = ref(0);
const totalQuestions = questions.length;
const currentQuestion = computed(() => questions[currentIndex.value]);

const selectedAnswer = ref<string | null>(null);
const correctCount = ref(0);
const showResults = ref(false);
const letters = ["A", "B", "C", "D", "E", "F"];

const answers = computed(() =>
  currentQuestion.value.answers.map((label, index) => ({
    letter: letters[index] ?? String(index + 1),
    label,
    isSelected: selectedAnswer.value === label,
    isDisabled: selectedAnswer.value !== null,
    isCorrect:
      selectedAnswer.value !== null && label === currentQuestion.value.correctAnswer,
    isWrong:
      selectedAnswer.value !== null &&
      label === selectedAnswer.value &&
      label !== currentQuestion.value.correctAnswer,
  }))
);

const feedback = computed(() => {
  if (!selectedAnswer.value) {
    return "Select an option to reveal the feedback.";
  }

  if (selectedAnswer.value === currentQuestion.value.correctAnswer) {
    return "Correct! Nice work.";
  }

  return `Incorrect. Correct answer: ${currentQuestion.value.correctAnswer}.`;
});

const handleSelect = (label: string) => {
  if (selectedAnswer.value !== null) {
    return;
  }

  selectedAnswer.value = label;
};

const isCurrentAnswerCorrect = (label: string | null) =>
  label !== null && label === currentQuestion.value.correctAnswer;

const isLastQuestion = computed(() => currentIndex.value >= totalQuestions - 1);
const canAdvance = computed(() => selectedAnswer.value !== null && !isLastQuestion.value);

const handleNext = () => {
  if (!canAdvance.value) {
    return;
  }

  if (isCurrentAnswerCorrect(selectedAnswer.value)) {
    correctCount.value += 1;
  }

  currentIndex.value += 1;
  selectedAnswer.value = null;
};

const canSubmit = computed(() => selectedAnswer.value !== null && isLastQuestion.value);

const handleSubmit = () => {
  if (!canSubmit.value) {
    return;
  }

  if (isCurrentAnswerCorrect(selectedAnswer.value)) {
    correctCount.value += 1;
  }

  showResults.value = true;
};
</script>

<template>
  <div class="min-h-screen bg-slate-50 px-4 py-10 text-slate-900">
    <div class="mx-auto w-full max-w-3xl space-y-6">
      <header class="space-y-2">
        <p class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Quiz Preview</p>
        <h1 class="text-3xl font-bold sm:text-4xl">Frontend Fundamentals</h1>
        <p class="text-base text-slate-600">
          Pick the best answer. This view is wired with data from the questions array.
        </p>
      </header>

      <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div v-if="!showResults" class="space-y-4">
          <Question :text="currentQuestion.text" />

          <div class="grid gap-3 sm:grid-cols-2">
            <Answer
              v-for="answer in answers"
              :key="answer.letter"
              :letter="answer.letter"
              :label="answer.label"
              :is-selected="answer.isSelected"
              :is-disabled="answer.isDisabled"
              :is-correct="answer.isCorrect"
              :is-wrong="answer.isWrong"
              @select="handleSelect(answer.label)"
            />
          </div>

          <div class="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            <span>{{ feedback }}</span>
            <span>{{ currentIndex + 1 }} / {{ totalQuestions }}</span>
          </div>

          <div class="flex items-center justify-end">
            <button
              v-if="!isLastQuestion"
              class="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
              :disabled="!canAdvance"
              type="button"
              @click="handleNext"
            >
              Next question
            </button>
            <button
              v-else
              class="rounded-full bg-emerald-600 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-500 disabled:cursor-not-allowed disabled:bg-emerald-200"
              :disabled="!canSubmit"
              type="button"
              @click="handleSubmit"
            >
              Submit quiz
            </button>
          </div>
        </div>

        <div v-else class="space-y-4">
          <div class="rounded-2xl border border-emerald-200 bg-emerald-50 px-6 py-8 text-center">
            <p class="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-500">Results</p>
            <h2 class="mt-3 text-3xl font-bold text-emerald-900">Quiz complete!</h2>
            <p class="mt-2 text-base text-emerald-700">
              You scored {{ correctCount }} out of {{ totalQuestions }}.
            </p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
