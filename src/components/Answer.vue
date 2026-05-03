<script setup lang="ts">
type AnswerProps = {
    text: string,
    disabled?: boolean,
    isSelected?: boolean
};

defineProps<AnswerProps>();

const emit = defineEmits<{
    (event: 'select', value: string): void;
}>();
</script>

<template>
    <button 
        type="button"
        :disabled="disabled"
        class="border-[1px] border-black rounded p-3 text-left text-sm hover:bg-blue-50"
        :class="isSelected ? 'border-black' : 'border-gray-300'"
        @click="emit('select', text)"
    >
        {{ text }}
    </button>
</template>