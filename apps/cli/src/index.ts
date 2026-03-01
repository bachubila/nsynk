#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import { authCommand } from './commands/auth.js';
import { stashCommand } from './commands/stash.js';
import { clipCommand } from './commands/clip.js';

const program = new Command();

program
  .name('nsynk')
  .description('CLI for nsynk clipboard synchronization')
  .version('1.0.0');

// Add commands
program.addCommand(authCommand);
program.addCommand(stashCommand);
program.addCommand(clipCommand);

// Handle unknown commands
program.on('command:*', () => {
  console.error(chalk.red('Invalid command: %s'), program.args.join(' '));
  console.log(chalk.gray('See --help for a list of available commands.'));
  process.exit(1);
});

program.parse();
