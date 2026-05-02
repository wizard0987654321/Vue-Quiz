<script setup lang="ts">
defineProps<{
  text: string;
}>();
</script>

<template>
  <div class="rounded-xl bg-slate-100 px-4 py-3">
    <p class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Question</p>
    <p class="mt-2 text-base font-semibold text-slate-900">
      {{ text }}
    </p>
  </div>
</template>
