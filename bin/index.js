#!/usr/bin/env node

import { program } from 'commander';
import chalk from 'chalk';
import { select } from '@inquirer/prompts';

const questions = [
  {
    question: "What is the The Cure's peak album?",
    choices: ["Bloodflowers(2000)", "Kiss Me, Kiss Me, Kiss Me (1987)", "Disintegration(1989)", "Wish(1992)"],
    answer: "Disintegration(1989)"
  },
  {
    question: "What song by The Cure reached #2 in US Top 100?",
    choices: ["Just Like Heaven", "Lovesong", "Friday I'm in Love", "Boys Don't Cry"],
    answer: "Lovesong"
  },
  {
    question: "Who is the frontman of The Cure?",
    choices: ["Martin Gore", "Ian Curtis", "David Bowie", "Robert Smith"],
    answer: "Robert Smith"
  },
];

// Initialize
let score = 0;
let timeUp = false;
const results = [];

const TIME_LIMIT_MS = 60000; // 60 seconds

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
};

// Game Loop
async function playTrivia() {
    console.log(chalk.blue.bold("🎸 Welcome to The Cure Trivia!"));
    console.log(chalk.gray(`You have ${TIME_LIMIT_MS / 1000} seconds. Answer fast!\n`));

    const timer = setTimeout(() => {
        timeUp = true;
        console.log(chalk.red("\n⏰ Time's up!"));
    }, TIME_LIMIT_MS);

    for (const q of questions) {
    if (timeUp) break;

    const shuffledChoices = shuffle(q.choices);
    const answer = await select({
        message: q.question,
        choices: shuffledChoices.map(choice => ({
            name: choice,
            value: choice
        }))
    });

    if (timeUp) break;

    const isCorrect = answer === q.answer;

    if (isCorrect) {
    console.log(chalk.green("✅ Correct!\n"));
    score++;
    } else {
    console.log(chalk.red(`❌ Incorrect. The correct answer was: ${q.answer}\n`));
    }

// Push to results
    results.push({
        question: q.question,
        correctAnswer: q.answer,
        userAnswer: answer,
        isCorrect: isCorrect
    });
    };

    console.log(chalk.yellow(`\n🏁 Final Score: ${score} / ${questions.length}`));

    clearTimeout(timer);
    console.log(chalk.magenta.bold("\n📋 Trivia Summary:"));

    results.forEach((item, index) => {
        const status = item.isCorrect
        ? chalk.green('✅ Correct')
        : chalk.red('❌ Incorrect');

    console.log(
      `\n${index + 1}. ${item.question}\n` +
      `   Your answer: ${item.userAnswer}\n` +
      `   Correct answer: ${item.correctAnswer}\n` +
      `   Result: ${status}`
    );
    });

  console.log(chalk.yellow(`\n🏁 Final Score: ${score} / ${questions.length}`));
}

// Start the game
playTrivia();