<script setup lang="ts">
    type QuestionProps = {
        text: string
    };

    defineProps<QuestionProps>();
</script>

<template>
    <h1 class="text-lg font-semibold">{{ text }}</h1>
</template>