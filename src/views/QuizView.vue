<script setup lang="ts">
import Question from '../components/Question.vue'
import Answer from '../components/Answer.vue'
import { ref } from 'vue'
import {questions} from '../data/questions'

const selectedAnswers = ref<(string | null)[]>(questions.map(() => null))
const submitted = ref(false)

const handleSubmit = () => {
    submitted.value = true;
}

</script>

<template>
    <main class="bg-white w-full p-20 flex flex-col items-center justify-center">
        <div class="flex gap-4 m-4">
            <div v-for="(item, index) in questions" :key="item.id" class="rounded border border-grey-300 p-3 ">
                <Question :text="item.questionText" />
                <div class="flex flex-col gap-2 mt-4">
                    <Answer v-for="answer in item.answers"
                    :key="answer"
                    :text="answer"
                    :isSelected="selectedAnswers[index] === answer"
                    :disabled="selectedAnswers[index] !== null"
                    @select ="selectedAnswers[index] = $event" 
                    />
                </div>
                <p
                    v-if="submitted"
                    class="mt-4 text-sm font-semibold"
                    :class="selectedAnswers[index] === item.correctAnswer ? 'text-green-500' : 'text-red-500'"
                >
                    {{ selectedAnswers[index] === item.correctAnswer ? 'richtig' : 'falsch' }}
                </p>
            </div>
        </div>
        <button class="bg-blue-500 text-white px-4 py-2 rounded mt-4" 
            @click="handleSubmit">
            Submit
        </button>
        <p v-if="submitted" class="mt-4 text-lg font-semibold">
            You scored {{ selectedAnswers.filter((answer, index) => answer === questions[index].correctAnswer).length }} out of {{ questions.length }}
        </p>
    </main>
</template>