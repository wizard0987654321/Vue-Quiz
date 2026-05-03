export type AnswerOption = {
    text: string,
    isCorrect: boolean
}

export type QuestionItem = {
    id: number,
    questionText: string,
    answers: AnswerOption[]
}

export const questions: QuestionItem[] = [
    {
        id: 1,
        questionText: 'What is Vue?',
        answers: [
            { text: 'A database', isCorrect: false },
            { text: 'A JavaScript framework', isCorrect: true },
            { text: 'A browser', isCorrect: false },
            { text: 'A CSS file', isCorrect: false },
        ],
    },
    {
        id: 2,
        questionText: 'What file extension does a Vue component use?',
        answers: [
            { text: '.js', isCorrect: false },
            { text: '.html', isCorrect: false },
            { text: '.vue', isCorrect: true },
            { text: '.css', isCorrect: false },
        ],
    },
    {
        id: 3,
        questionText: 'What does Vue help you build?',
        answers: [
            { text: 'Operating systems', isCorrect: false },
            { text: 'Hardware', isCorrect: false },
            { text: 'Game consoles', isCorrect: false },
            { text: 'Web pages', isCorrect: true },
        ],
    },
]