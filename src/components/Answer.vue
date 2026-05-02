<script setup lang="ts">
const props = defineProps<{
  letter: string;
  label: string;
  isSelected: boolean;
  isDisabled: boolean;
  isCorrect: boolean;
  isWrong: boolean;
}>();

const emit = defineEmits<{
  (event: "select"): void;
}>();

const handleClick = () => {
  if (props.isDisabled) {
    return;
  }

  emit("select");
};
</script>

<template>
  <button
    :class="[
      'rounded-xl border px-4 py-3 text-left text-sm font-medium shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-400',
      isWrong
        ? 'border-rose-400 bg-rose-50 text-rose-900 shadow-md'
        : isCorrect
          ? 'border-emerald-400 bg-emerald-50 text-emerald-900 shadow-md'
          : 'border-slate-200 bg-white text-slate-700',
      isDisabled
        ? isWrong || isCorrect || isSelected
          ? 'cursor-not-allowed'
          : 'cursor-not-allowed opacity-60'
        : 'hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-900 hover:shadow-md',
    ]"
    :aria-pressed="isSelected"
    :disabled="isDisabled"
    type="button"
    @click="handleClick"
  >
    <span
      :class="[
        'text-xs font-semibold uppercase tracking-[0.2em]',
        isWrong ? 'text-rose-600' : isCorrect ? 'text-emerald-600' : 'text-slate-400',
      ]"
    >
      {{ letter }}
    </span>
    <span
      :class="[
        'mt-2 block text-sm',
        isWrong ? 'text-rose-900' : isCorrect ? 'text-emerald-900' : 'text-slate-800',
      ]"
    >
      {{ label }}
    </span>
  </button>
</template>
