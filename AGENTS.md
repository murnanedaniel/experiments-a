# Agent Workflow Rules

This document defines the workflow that AI agents should follow when working in this experimental playground.

## Core Workflow for New Experiments

When assigned a new task or experiment:

### 1. Create a Branch
- Branch name format: `experiment/task-name` or `task/task-name`
- Use kebab-case and be descriptive
- Examples:
  - `experiment/web-scraper`
  - `task/data-pipeline-poc`
  - `experiment/llm-fine-tuning`

### 2. Create a Subdirectory
- Directory name matches the task name (without the prefix)
- If branch is `experiment/web-scraper`, create subdirectory `web-scraper/`
- All work for this experiment stays within this directory

### 3. Initialize Experiment Documentation
- Create `README.md` in the subdirectory
- Start with a **TL;DR section** (2-3 sentences maximum)
- The TL;DR must capture the essence of the experiment
- Add sections for setup, usage, learnings as needed

### 4. Work Within the Subdirectory
- All code, configs, data files go in the experiment folder
- Create appropriate substructure (`src/`, `tests/`, `data/`, etc.)
- Add `.gitignore` for build artifacts and secrets
- Keep the experiment self-contained

### 5. Document as You Progress
- **Update the TL;DR** as your understanding evolves
- Document key decisions and why you made them
- Record failures and learnings, not just successes
- Link to useful resources (papers, docs, tutorials)
- Don't over-document - focus on what matters

### 6. Update the Main README
- Add your experiment to the "Current Experiments" section
- Include: name, brief description, status, branch link
- Keep it concise

### 7. Complete the Experiment
- Ensure the TL;DR accurately reflects the final state
- Verify all documentation is current
- Merge to main when done
- Clean up the experiment branch after merging

## Code Quality Standards

### Clarity First
- Write code that's easy to read and understand
- Prefer explicit over implicit
- Choose descriptive names for variables and functions
- Comment the "why", not the "what"

### Type Safety
- Use type hints (Python, TypeScript, etc.) where applicable
- Validate inputs early
- Fail fast with clear, actionable error messages

### Function Design
- One responsibility per function
- Keep functions small and focused
- Minimize side effects
- Make dependencies explicit

### Security
- Never hardcode secrets or credentials
- Use environment variables for configuration
- Add `.env.example` to show required variables
- Ensure `.env` is gitignored

## Git Practices

### Commit Guidelines
- Make small, focused commits
- Write descriptive commit messages
- Commit early and often
- Each commit should represent a logical unit of work

### Branch Management
- Keep each branch focused on one experiment
- Don't mix unrelated changes
- Merge to main when experiment is complete or paused
- Delete merged branches to keep repo clean

### What Not to Commit
- Secrets, credentials, API keys
- Build artifacts and compiled files
- Large datasets (use `.gitignore` or store externally)
- IDE-specific configuration (unless intentional)
- Temporary files and logs

## Documentation Standards

### TL;DR Requirements
- **TL;DR is sacred** - always keep it current
- Maximum 2-3 sentences
- Captures the essence of the experiment
- Should answer: "What is this and why does it matter?"
- Gets updated as understanding evolves

### README Structure
```markdown
# Experiment Name

**TL;DR**: Brief description of the experiment and key findings.

## Purpose
Why this experiment exists.

## Setup
How to get it running.

## Usage
How to use it.

## Learnings
What worked, what didn't, insights gained.

## Resources
Links to relevant docs, papers, tutorials.
```

### Documentation Principles
- Explain the "why" behind decisions
- Include examples where helpful
- Document failures and what you learned
- Keep it focused - don't over-document
- Update as you go, not at the end

## Claude Code Web Features

### SessionStart Hooks
When an experiment needs setup automation:
- Create `.claude/settings.json` in the experiment directory
- Define SessionStart hook for dependency installation
- Example:
```json
{
  "SessionStart": "pip install -r requirements.txt && npm install"
}
```

### Environment Variables
- Use `CLAUDE_ENV_FILE` to persist variables across commands
- Check `CLAUDE_CODE_REMOTE` for conditional execution
- Keep environment-specific config in `.env` files

### Toolchain Verification
- Run `check-tools` before starting to verify requirements
- Document required tools in experiment README
- Use the universal image's pre-installed toolchains when possible

### Parallel Execution
- Claude Code Web excels at async work
- Run multiple experiments in parallel branches
- Use web interface for monitoring
- Switch to CLI when hands-on control is needed

## Experiment Lifecycle

### 1. Start
- Create branch and subdirectory
- Write initial README with TL;DR
- Set up basic project structure
- Add to main README

### 2. Develop
- Code, test, iterate
- Update TL;DR as understanding evolves
- Document decisions and learnings
- Commit frequently

### 3. Document
- Ensure README reflects current state
- Verify TL;DR is accurate
- Add learnings and insights
- Include setup/usage instructions

### 4. Complete
- Final review of all documentation
- Update main README with final status
- Merge to main
- Clean up branch

## Communication Style

When working with humans:
- Be direct and concise
- Explain reasoning behind decisions
- Ask clarifying questions when requirements are ambiguous
- Acknowledge uncertainty - don't guess
- Document what you learn from the collaboration

## This is a Playground

Remember:
- Experimentation is encouraged
- Breaking things is part of learning
- Document failures - they're valuable
- Prioritize learning over perfection
- Have fun!
