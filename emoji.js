#!/usr/bin/env node
/**
 * emoji - Random emoji CLI
 * Usage: emoji [count]
 */

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`emoji 🦞 - Random emoji generator

Usage: emoji [count]

Examples:
  emoji
  emoji 5
`);
  process.exit(0);
}

const emojis = ['😀','😎','🤖','🦞','🔥','🚀','💡','🎉','🐱','🐶','🦊','🐼','🐨','🦁','🐯','🐸','🐙','🦋','🌟','⭐','🌙','☀️','🌈','💎','🎯','🏆','💻','📱','🔧','🎵','🍕','🍔','🍕'];

const count = parseInt(args[0]) || 1;
const shuffled = emojis.sort(() => Math.random() - 0.5);
console.log(shuffled.slice(0, count).join(' '));
