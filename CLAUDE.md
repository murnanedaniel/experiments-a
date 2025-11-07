# Experiments A - Agent Specifications

## Repository Purpose

This is a public experimental playground for testing AI coding assistants (Claude Code Web, Cursor, Codex Cloud, etc.). The repository is designed for rapid prototyping, learning, and documenting what works.

## Agent Workflow

@AGENTS.md

## Repository Structure

- **Main branch**: Stable, merged experiments with complete documentation
- **Experiment branches**: Active work follows `experiment/task-name` or `task/task-name` pattern
- **Subdirectories**: Each experiment lives in its own self-contained subdirectory

## Key Principles

1. **Isolation**: Each experiment is self-contained in its own branch and subdirectory
2. **Documentation-first**: Every experiment MUST have a README with a TL;DR at the top
3. **Learning over perfection**: Document failures and learnings, not just successes
4. **Parallel work**: This playground excels at running multiple experiments simultaneously

## Environment

This repository is optimized for Claude Code Web:
- Use SessionStart hooks in experiment subdirectories for automation
- Run `check-tools` before starting to verify available toolchains
- Leverage async execution for parallel experiments
- Switch to CLI when hands-on control is needed

## Documentation Requirements

Each experiment subdirectory must contain:
- `README.md` with TL;DR section at the top (REQUIRED)
- `CLAUDE.md` for detailed specifications (OPTIONAL, for complex experiments)
- `.claude/settings.json` for SessionStart hooks (OPTIONAL, when automation is needed)
- `.gitignore` to exclude build artifacts and secrets

## Security

- Never commit secrets, credentials, or sensitive data
- Use `.env.example` to template required environment variables
- Add actual `.env` files to `.gitignore`
- Use minimal network access (allowlist only what's needed)

## Success Criteria

An experiment is considered complete when:
1. The code works as intended (or documented failures explain why it doesn't)
2. The experiment README has an up-to-date TL;DR
3. Key decisions and learnings are documented
4. The main README lists the experiment with summary
5. The branch is merged to main

## This is a Playground

Break things. Try new approaches. Document what you learn. Have fun.
