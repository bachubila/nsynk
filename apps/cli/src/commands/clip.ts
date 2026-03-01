import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { readFile } from 'fs/promises';
import { ConvexClient } from '../lib/api.js';
import { ConfigManager } from '../lib/storage.js';
import { checkAuthStatus } from '../lib/auth.js';

export const clipCommand = new Command('clip')
  .description('Manage clips in stashes');

clipCommand
  .command('add <slug> <content>')
  .description('Add a text clip to a stash')
  .action(async (slug, content) => {
    const spinner = ora('Adding clip...').start();

    try {
      if (!(await checkAuthStatus())) {
        spinner.fail(chalk.red('Not authenticated'));
        console.log(chalk.gray('Run "nsynk auth" to authenticate'));
        process.exit(1);
      }

      const deviceId = await ConfigManager.getDeviceId();
      const convexUrl = await ConfigManager.getConvexUrl();
      const client = new ConvexClient({ convexUrl, deviceId });

      // First get the stash to find its ID
      const stashResult = await client.getStash(slug);
      if (stashResult.error) {
        spinner.fail(chalk.red(`Stash not found: ${stashResult.error}`));
        return;
      }

      const clip = {
        type: 'text' as const,
        content: content,
      };

      const result = await client.addClip(stashResult.res._id, clip);

      spinner.succeed(chalk.green('Clip added successfully!'));
      console.log(chalk.blue('📝 Text clip added to:'), chalk.cyan(slug));
      console.log(chalk.gray('Content:'), content);

    } catch (error) {
      spinner.fail(chalk.red('Failed to add clip'));
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  });

clipCommand
  .command('add-file <slug> <filepath>')
  .description('Add a file clip to a stash')
  .action(async (slug, filepath) => {
    const spinner = ora('Adding file clip...').start();

    try {
      if (!(await checkAuthStatus())) {
        spinner.fail(chalk.red('Not authenticated'));
        console.log(chalk.gray('Run "nsynk auth" to authenticate'));
        process.exit(1);
      }

      const deviceId = await ConfigManager.getDeviceId();
      const convexUrl = await ConfigManager.getConvexUrl();
      const client = new ConvexClient({ convexUrl, deviceId });

      // Read file
      const fileBuffer = await readFile(filepath);
      const fileStats = await Bun.file(filepath).text(); // Get file info
      
      // For now, we'll create a basic file clip
      // In a real implementation, you'd upload the file to storage first
      const clip = {
        type: 'document' as const,
        file_size_bytes: fileBuffer.length,
        file_hash: Bun.hash(fileBuffer).toString(),
        file_name: filepath.split('/').pop() || 'unknown',
        file_url: '', // Would be set after file upload
        file_key: '', // Would be set after file upload
      };

      // First get the stash to find its ID
      const stashResult = await client.getStash(slug);
      if (stashResult.error) {
        spinner.fail(chalk.red(`Stash not found: ${stashResult.error}`));
        return;
      }

      const result = await client.addClip(stashResult.res._id, clip);

      spinner.succeed(chalk.green('File clip added successfully!'));
      console.log(chalk.blue('📄 File clip added to:'), chalk.cyan(slug));
      console.log(chalk.gray('File:'), clip.file_name);
      console.log(chalk.gray('Size:'), `${clip.file_size_bytes} bytes`);
      
      console.log(chalk.yellow('\n⚠️  Note: File upload to storage not implemented yet'));
      console.log(chalk.gray('The file clip has been created but the file is not uploaded'));

    } catch (error) {
      spinner.fail(chalk.red('Failed to add file clip'));
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  });

clipCommand
  .command('pipe <slug>')
  .description('Add content from stdin to a stash')
  .action(async (slug) => {
    const spinner = ora('Reading from stdin...').start();

    try {
      if (!(await checkAuthStatus())) {
        spinner.fail(chalk.red('Not authenticated'));
        console.log(chalk.gray('Run "nsynk auth" to authenticate'));
        process.exit(1);
      }

      // Read from stdin
      let content = '';
      process.stdin.setEncoding('utf8');
      
      for await (const chunk of process.stdin) {
        content += chunk;
      }

      if (!content.trim()) {
        spinner.fail(chalk.red('No content received from stdin'));
        console.log(chalk.gray('Usage: echo "hello" | nsynk clip pipe <slug>'));
        return;
      }

      spinner.text = 'Adding clip...';

      const deviceId = await ConfigManager.getDeviceId();
      const convexUrl = await ConfigManager.getConvexUrl();
      const client = new ConvexClient({ convexUrl, deviceId });

      // First get the stash to find its ID
      const stashResult = await client.getStash(slug);
      if (stashResult.error) {
        spinner.fail(chalk.red(`Stash not found: ${stashResult.error}`));
        return;
      }

      const clip = {
        type: 'text' as const,
        content: content.trim(),
      };

      const result = await client.addClip(stashResult.res._id, clip);

      spinner.succeed(chalk.green('Clip added from stdin!'));
      console.log(chalk.blue('📝 Text clip added to:'), chalk.cyan(slug));
      console.log(chalk.gray('Length:'), `${content.length} characters`);

    } catch (error) {
      spinner.fail(chalk.red('Failed to add clip from stdin'));
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  });