export type QuestionItem = {
    id: number,
    questionText: string,
    answers: string[],
    correctAnswer: string
}

export const questions: QuestionItem[] = [
    {
        id: 1,
        questionText: 'What is Vue?',
        answers: ['A JavaScript framework', 'A database', 'A browser', 'A CSS file'],
        correctAnswer: 'A JavaScript framework',
    },
    {
        id: 2,
        questionText: 'What file extension does a Vue component use?',
        answers: ['.vue', '.js', '.html', '.css'],
        correctAnswer: '.vue',
    },
    {
        id: 3,
        questionText: 'What does Vue help you build?',
        answers: ['Web pages', 'Operating systems', 'Hardware', 'Game consoles'],
        correctAnswer: 'Web pages',
    },
]