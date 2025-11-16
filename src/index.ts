#!/usr/bin/env node
import * as p from 'clack';
import pc from 'picocolors';
import { Command } from 'commander';
import { generateProject } from './generate.js';

const program = new Command();

program
  .name('create-r2-stack')
  .description('Generate your modular stack')
  .version('0.1.0')
  .argument('[project-name]', 'Project directory name')
  .action(async (projectName) => {
    if (!projectName) {
      projectName = await p.text({
        message: 'Project name',
        placeholder: 'my-app',
        validate: (value) => (!value ? 'Required' : undefined),
      });
    }

    console.clear();
    p.intro(`${pc.bgCyan(pc.black(' create-r2-stack '))}`);

    const framework = await p.select({
      message: 'Choose your framework',
      options: [
        { value: 'nextjs', label: 'Next.js' },
        { value: 'vite', label: 'Vite' },
      ],
    });

    const packageManager = await p.select({
      message: 'Choose package manager',
      options: [
        { value: 'npm', label: 'npm' },
        { value: 'pnpm', label: 'pnpm' },
        { value: 'yarn', label: 'yarn' },
        { value: 'bun', label: 'bun' },
      ],
    });

    const auth = await p.select({
      message: 'Choose auth provider',
      options: [
        { value: 'clerk', label: 'Clerk' },
        { value: 'workos', label: 'WorkOS' },
      ],
    });

    const db = await p.select({
      message: 'Choose database',
      options: [
        { value: 'postgres', label: 'PostgreSQL' },
        { value: 'convex', label: 'Convex' },
      ],
    });

    const shadcn = await p.confirm({
      message: 'Add shadcn/ui?',
      initialValue: true,
    });

    const s = p.spinner();
    s.start('Creating project...');

    try {
      await generateProject({
        framework,
        auth,
        db,
        packageManager,
        shadcn,
        projectName,
      });
      s.stop('Done!');
      p.outro(
        `${pc.green(
          '✓'
        )} Project ready! Run: cd ${projectName} && ${packageManager} install`
      );
    } catch (error) {
      s.stop('Failed!');
      p.cancel(String(error));
      process.exit(1);
    }
  });

program.parse();
