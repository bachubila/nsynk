import { Command } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { ConvexClient } from '../lib/api.js';
import { ConfigManager } from '../lib/storage.js';
import { checkAuthStatus } from '../lib/auth.js';

export const stashCommand = new Command('stash')
  .description('Manage stashes');

stashCommand
  .command('create')
  .description('Create a new stash')
  .option('--one-time', 'Create a one-time stash that disappears after viewing')
  .action(async (options) => {
    const spinner = ora('Creating stash...').start();

    try {
      // Check authentication
      if (!(await checkAuthStatus())) {
        spinner.fail(chalk.red('Not authenticated'));
        console.log(chalk.gray('Run "nsynk auth" to authenticate'));
        process.exit(1);
      }

      const deviceId = await ConfigManager.getDeviceId();
      const convexUrl = await ConfigManager.getConvexUrl();
      const client = new ConvexClient({ convexUrl, deviceId });

      const result = await client.createStash({
        device_id: deviceId!,
        one_time: options.oneTime || false,
      });

      spinner.succeed(chalk.green('Stash created successfully!'));
      console.log(chalk.blue('🔗 Slug:'), chalk.cyan(result.slug));
      console.log(chalk.blue('📝 Stash ID:'), result.stash_id);

      if (options.oneTime) {
        console.log(chalk.yellow('⚠️  This is a one-time stash'));
      }

      console.log(chalk.gray(`View at: https://nsynk.vercel.app/stash/${result.slug}`));

    } catch (error) {
      spinner.fail(chalk.red('Failed to create stash'));
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  });

stashCommand
  .command('list')
  .description('List all your stashes')
  .action(async () => {
    const spinner = ora('Loading stashes...').start();

    try {
      if (!(await checkAuthStatus())) {
        spinner.fail(chalk.red('Not authenticated'));
        console.log(chalk.gray('Run "nsynk auth" to authenticate'));
        process.exit(1);
      }

      const deviceId = await ConfigManager.getDeviceId();
      const convexUrl = await ConfigManager.getConvexUrl();
      const client = new ConvexClient({ convexUrl, deviceId });

      const stashes = await client.listStashes();

      spinner.succeed(chalk.green('Stashes loaded'));

      if (stashes.length === 0) {
        console.log(chalk.gray('No stashes found. Create one with "nsynk stash create"'));
        return;
      }

      console.log(chalk.blue('\n📦 Your Stashes:'));
      stashes.forEach((stash, index) => {
        const oneTimeBadge = stash.one_time ? chalk.yellow('[ONE-TIME]') : '';
        console.log(`  ${index + 1}. ${chalk.cyan(stash.slug)} ${oneTimeBadge}`);
        console.log(`     ${chalk.gray(`ID: ${stash._id}`)}`);
        if (stash.one_time) {
          console.log(`     ${chalk.yellow('⚠️  Will disappear after viewing')}`);
        }
        console.log('');
      });

    } catch (error) {
      spinner.fail(chalk.red('Failed to load stashes'));
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  });

stashCommand
  .command('get <slug>')
  .description('Get and display a stash by slug')
  .action(async (slug) => {
    const spinner = ora(`Loading stash ${slug}...`).start();

    try {
      if (!(await checkAuthStatus())) {
        spinner.fail(chalk.red('Not authenticated'));
        console.log(chalk.gray('Run "nsynk auth" to authenticate'));
        process.exit(1);
      }

      const deviceId = await ConfigManager.getDeviceId();
      const convexUrl = await ConfigManager.getConvexUrl();
      const client = new ConvexClient({ convexUrl, deviceId });

      const result = await client.getStash(slug);

      if (result.error || !result.res) {
        spinner.fail(chalk.red(`Error: ${result.error}`));
        return;
      }

      spinner.succeed(chalk.green('Stash loaded'));

      const stash = result.res;
      console.log(chalk.blue(`\n📦 Stash: ${chalk.cyan(stash.slug)}`));
      console.log(chalk.gray(`ID: ${stash._id}`));
      console.log(chalk.gray(`Owner: ${stash.owner_device_id}`));

      if (stash.one_time) {
        console.log(chalk.yellow('⚠️  ONE-TIME STASH'));
      }

      if (stash.isVisitor) {
        console.log(chalk.blue('👤 Viewing as visitor'));
      } else {
        console.log(chalk.green('👤 Viewing as owner'));
      }

      if (stash.clips && stash.clips.length > 0) {
        console.log(chalk.blue('\n📋 Clips:'));
        stash.clips.forEach((clip, index) => {
          console.log(`  ${index + 1}. ${chalk.cyan(clip.clip.type)}`);

          if (clip.clip.type === 'text' && clip.clip.content) {
            const preview = clip.clip.content.length > 100
              ? clip.clip.content.substring(0, 100) + '...'
              : clip.clip.content;
            console.log(`     ${chalk.gray(preview)}`);
          } else {
            console.log(`     ${chalk.gray(clip.clip.file_name || 'Unnamed file')}`);
            console.log(`     ${chalk.gray(`Size: ${clip.clip.file_size_bytes} bytes`)}`);
          }
          console.log('');
        });
      } else {
        console.log(chalk.gray('\nNo clips in this stash'));
      }

    } catch (error) {
      spinner.fail(chalk.red('Failed to load stash'));
      console.error(chalk.red('Error:'), error instanceof Error ? error.message : 'Unknown error');
      process.exit(1);
    }
  });
