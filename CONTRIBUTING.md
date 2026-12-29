# Contributing

Thank you for your interest in improving SURU Language Support for Visual Studio Code.

## Before contributing

- Read the [SURU language specification](https://github.com/suru-language/suru).
- Check existing issues and pull requests.
- Keep editor behavior aligned with the current compiler and language specification.
- Do not add syntax highlighting, snippets or completions for syntax the compiler does not accept.

## Development

This repository has no runtime npm dependencies. Use Node.js 22 or later.

```bash
npm test
npm run check:json
```

## Pull requests

- Explain the user-facing problem and proposed solution.
- Include or update tests.
- Update the changelog and documentation when behavior changes.
- Keep changes focused and avoid unrelated compiler changes.

The extension must invoke the installed SURU compiler rather than implementing its own parser or semantic analyzer.
