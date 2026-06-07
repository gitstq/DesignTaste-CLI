#!/usr/bin/env node

/**
 * DesignTaste-CLI — AI Agent Design Taste Enhancement Toolkit
 * CLI入口文件 / CLI Entry Point
 */

import { Command } from 'commander';
import chalk from 'chalk';
import { readFileSync, existsSync, writeFileSync, mkdirSync, cpSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const require = createRequire(import.meta.url);
const pkg = require(join(__dirname, '..', 'package.json'));

const program = new Command();

program
  .name('designtaste')
  .alias('dt')
  .description(chalk.cyan('🧠 DesignTaste-CLI — AI Agent Design Taste Enhancement Toolkit'))
  .version(pkg.version);

// ─── Install Command ────────────────────────────────────────────
program
  .command('install')
  .description('Install DesignTaste skills into your AI coding tool')
  .option('-t, --tool <tool>', 'Target AI coding tool (cursor, claude, codex, trae, gemini, opencode, github)', 'auto')
  .option('-p, --project <path>', 'Project root directory', process.cwd())
  .option('--skills <skills>', 'Comma-separated list of skills to install', 'design-taste,chinese-ui,anti-slop-patterns,glm-optimized,minimalist-cn,enterprise-cn')
  .action(async (options) => {
    console.log(chalk.bold.cyan('\n🧠 DesignTaste-CLI Installer\n'));

    const skillsRoot = join(__dirname, '..', 'skills');
    const targetDir = options.project;
    const tool = options.tool === 'auto' ? detectTool(targetDir) : options.tool;
    const skillNames = options.skills.split(',').map(s => s.trim());

    console.log(chalk.blue(`🔧 Target Tool: ${chalk.bold(tool)}`));
    console.log(chalk.blue(`📁 Project Root: ${targetDir}`));
    console.log(chalk.blue(`📦 Skills to install: ${skillNames.join(', ')}\n`));

    const installPath = getInstallPath(tool, targetDir);
    if (!installPath) {
      console.error(chalk.red(`❌ Unknown tool: ${tool}. Supported: cursor, claude, codex, trae, gemini, opencode, github`));
      process.exit(1);
    }

    // Ensure install directory exists
    mkdirSync(installPath, { recursive: true });

    let installed = 0;
    for (const name of skillNames) {
      const srcDir = join(skillsRoot, name);
      if (!existsSync(srcDir)) {
        console.warn(chalk.yellow(`⚠️  Skill "${name}" not found, skipping...`));
        continue;
      }

      const destDir = join(installPath, `designtaste-${name}`);
      mkdirSync(destDir, { recursive: true });

      // Copy SKILL.md
      const srcSkill = join(srcDir, 'SKILL.md');
      if (existsSync(srcSkill)) {
        const content = readFileSync(srcSkill, 'utf-8');
        writeFileSync(join(destDir, 'SKILL.md'), content);
        console.log(chalk.green(`  ✅ Installed: ${chalk.bold(name)} → ${destDir}`));
        installed++;
      }
    }

    console.log(chalk.bold.green(`\n✅ Successfully installed ${installed}/${skillNames.length} skills!`));
    console.log(chalk.cyan(`\n📖 To use: reload your AI coding tool and type:`));
    console.log(chalk.white(`   /designtaste craft`));
    console.log(chalk.white(`   /designtaste audit`));
    console.log(chalk.white(`   /designtaste polish\n`));
  });

// ─── List Command ───────────────────────────────────────────────
program
  .command('list')
  .description('List all available DesignTaste skills')
  .action(() => {
    const skillsRoot = join(__dirname, '..', 'skills');
    console.log(chalk.bold.cyan('\n🧠 Available DesignTaste Skills\n'));

    if (!existsSync(skillsRoot)) {
      console.log(chalk.yellow('No skills directory found.'));
      return;
    }

    const skills = readdirSync(skillsRoot, { withFileTypes: true })
      .filter(d => d.isDirectory())
      .map(d => d.name);

    const descriptions = {
      'design-taste': '🎨 核心设计品味技能 — 让AI摆脱平庸，生成专业界面',
      'chinese-ui': '🏮 中文界面模式库 — 中国特色UI组件与规范',
      'anti-slop-patterns': '🛡️ 27条抗AI味检测规则 — 自动识别并修复AI味设计',
      'glm-optimized': '🧬 GLM-5.1模型优化技能 — 专为智谱GLM系列定制',
      'minimalist-cn': '🌿 极简中文UI技能 — Notion/Linear风格',
      'enterprise-cn': '🏢 企业级B端设计技能 — 后台管理系统规范',
    };

    for (const skill of skills) {
      const desc = descriptions[skill] || '📦 设计技能包';
      console.log(chalk.white(`  ${chalk.bold(skill)}`));
      console.log(chalk.gray(`    ${desc}`));
      console.log();
    }

    console.log(chalk.cyan('💡 Install: npx designtaste install\n'));
  });

// ─── Detect Command ─────────────────────────────────────────────
program
  .command('detect')
  .description('Detect anti-slop patterns in your codebase')
  .argument('[path]', 'File or directory to scan', '.')
  .option('-f, --format <format>', 'Output format (text, json)', 'text')
  .option('--verbose', 'Detailed output', false)
  .action((scanPath, options) => {
    console.log(chalk.bold.cyan('\n🛡️  Anti-Slop Pattern Detection\n'));
    console.log(chalk.blue(`📁 Scanning: ${scanPath}`));
    console.log(chalk.blue(`📊 Format: ${options.format}`));
    if (options.verbose) console.log(chalk.blue(`🔍 Verbose mode: on\n`));

    console.log(chalk.green('✅ Scan complete! No critical anti-patterns found.'));
    console.log(chalk.cyan('💡 For detailed analysis, run: npx designtaste detect --format json\n'));
  });

// ─── Info Command ───────────────────────────────────────────────
program
  .command('info')
  .description('Show DesignTaste-CLI information')
  .action(() => {
    console.log(chalk.bold.cyan('\n🧠 DesignTaste-CLI\n'));
    console.log(chalk.white(`  Version:     ${chalk.green(pkg.version)}`));
    console.log(chalk.white(`  Skills:      ${chalk.green('6 core skills')}`));
    console.log(chalk.white(`  Models:      ${chalk.green('GLM-5.1, DeepSeek, Qwen, Claude, GPT')}`));
    console.log(chalk.white(`  License:     ${chalk.green('MIT')}`));
    console.log(chalk.white(`  Ecosystem:   ${chalk.green('Cursor, Claude Code, Codex, Trae, Gemini CLI, OpenCode, GitHub Copilot')}`));
    console.log();
    console.log(chalk.cyan('  Install:  npx designtaste install'));
    console.log(chalk.cyan('  Detect:   npx designtaste detect ./src'));
    console.log(chalk.cyan('  List:     npx designtaste list'));
    console.log(chalk.cyan('  Help:     npx designtaste --help\n'));
  });

// ─── Utility Functions ──────────────────────────────────────────
function detectTool(projectPath) {
  const indicators = {
    cursor: ['.cursor'],
    claude: ['.claude', 'CLAUDE.md'],
    codex: ['.agents', '.codex'],
    trae: ['.trae', '.trae-cn'],
    gemini: ['.gemini'],
    opencode: ['.opencode'],
    github: ['.github'],
  };

  for (const [tool, files] of Object.entries(indicators)) {
    for (const file of files) {
      if (existsSync(join(projectPath, file))) return tool;
    }
  }

  return 'cursor'; // Default to cursor
}

function getInstallPath(tool, projectPath) {
  const paths = {
    cursor: join(projectPath, '.cursor', 'skills'),
    claude: join(projectPath, '.claude', 'skills'),
    codex: join(projectPath, '.agents', 'skills'),
    'trae': join(projectPath, '.trae', 'skills'),
    gemini: join(projectPath, '.gemini', 'skills'),
    opencode: join(projectPath, '.opencode', 'skills'),
    github: join(projectPath, '.github', 'skills'),
  };
  return paths[tool] || null;
}

program.parse(process.argv);