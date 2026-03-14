# Contributing to @dndhub/types

First off, thank you for considering contributing to @dndhub/types! 🎉

## Code of Conduct

This project and everyone participating in it is governed by the [DNDHUBS Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check existing issues at `https://github.com/dndhubs/types/issues`. When creating a bug report, include as many details as possible using our issue template.

### 💡 Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues at `https://github.com/dndhubs/types/issues`. When creating an enhancement suggestion, include:
- A clear and descriptive title
- A detailed description of the proposed enhancement
- Examples of how it would be used
- Why this enhancement would be useful

### 🔧 Pull Requests

1. Fork the repo at `https://github.com/dndhubs/types` and create your branch from `main`.
2. If you've added code, add tests.
3. Ensure the test suite passes.
4. Make sure your code lints.
5. Issue that pull request!

## Development Setup

```bash
# Clone your fork
git clone https://github.com/dndhubs/types.git
cd types

# Install dependencies
npm install

# Type-check
npm run typecheck

# Lint
npm run lint

# Build
npm run build
```

## Types Contributions

When contributing to the @dndhub/types library:

- Follow the exact naming, structure, and documentation rules in **[DNDHUB_TERMINOLOGY_STANDARDS.md](./DNDHUB_TERMINOLOGY_STANDARDS.md)**.
- Every exported symbol **must** use the JSDoc template defined in section 23 of the terminology guide.
- Prefer `type` for unions and simple shapes, `interface` for extensible schemas.
- Include practical examples (preferably in the context of Fluxr, DataOrb, or Trakrr).
- Ensure full backward compatibility.

**Example** (following the official terminology standards):

```typescript
// Schema (interface – extensible)
export interface UserSchema {
  id: string;
  email: string;
  name?: string;
  createdAt: number;
}

/**
 * @see https://github.com/dndhubs/types/blob/main/src/schema/user-schema.ts
 * @see https://github.com/dndhubs/types/wiki/UserSchema
 * @see https://github.com/dndhubs/types/discussions/new?category=general&title=Feedback%20on%20UserSchema
 *
 * Core user data structure used for validation, persistence, and audit events across the DNDHUBS ecosystem.
 *
 * @example
 * const user: UserSchema = {
 *   id: 'nid_abc123',
 *   email: 'user@dndhubs.com',
 *   name: 'Alex Rivera',
 *   createdAt: Date.now()
 * };
 */

// Type (union – for state or response shapes)
export type AuthState =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'authenticated'; user: UserSchema }
  | { status: 'error'; message: string; code?: number };
```

## Commit Guidelines

We follow Conventional Commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation changes
- `style:` Code style changes (formatting, etc.)
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Maintenance tasks

Example:
```
feat: add UserSchema and AuthState types

- Follow DNDHUB_TERMINOLOGY_STANDARDS.md
- Include full JSDoc with @see links
- Add practical Fluxr/DataOrb usage example
```

## Documentation Style Guide

- Use Markdown for all documentation.
- Include code examples where applicable.
- Keep language clear and concise.
- Add navigation links between related topics in the wiki (`https://github.com/dndhubs/types/wiki`).

## Questions?

Feel free to open an issue with the question label or start a discussion at `https://github.com/dndhubs/types/discussions`.

## Recognition

Contributors will be recognized in:

- The project README (`https://github.com/dndhubs/types/blob/main/README.md`)
- Release notes
- Our documentation site (`https://dndhubs.com/docs/types`)

Thank you for contributing to @dndhub/types, managed by DNDHUBS LIMITED! 🚀