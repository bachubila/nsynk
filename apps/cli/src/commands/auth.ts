import { Command } from 'commander';
import chalk from 'chalk';
import { authenticate, checkAuthStatus } from '../lib/auth.js';

export const authCommand = new Command('auth')
  .description('Authenticate with nsynk')
  .option('-s, --status', 'Check authentication status')
  .action(async (options: {status: boolean}) => {
    if (options.status) {
      const isAuthenticated = await checkAuthStatus();
      if (isAuthenticated) {
        console.log(chalk.green('✅ Authenticated'));
      } else {
        console.log(chalk.red('❌ Not authenticated'));
        console.log(chalk.gray('Run "nsynk auth" to authenticate'));
      }
      return;
    }

    console.log(chalk.blue('🔐 Starting nsynk authentication...'));
    await authenticate();
    process.exit(0);
  });
