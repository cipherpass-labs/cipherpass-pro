# Contributing to CipherPass Protocol

Thank you for your interest in contributing to CipherPass Protocol!

## Development Setup

### Prerequisites

- Node.js >= 18.0.0
- Rust >= 1.70.0
- Soroban CLI
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/cipherpass-labs/cipherpass-pro.git
cd cipherpass-pro
```

2. Install dependencies:
```bash
npm install
```

3. Build all packages:
```bash
npm run build
```

## Project Structure

```
cipherpass-pro/
├── packages/
│   ├── sdk/          # TypeScript SDK
│   ├── crypto/       # Cryptographic primitives
│   └── cli/          # Command-line interface
├── contracts/
│   └── identity/     # Soroban smart contracts
├── docs/             # Documentation
└── examples/         # Integration examples
```

## Development Workflow

### Making Changes

1. Create a new branch:
```bash
git checkout -b feature/your-feature-name
```

2. Make your changes

3. Build and test:
```bash
npm run build
npm run test
npm run lint
```

4. Commit your changes:
```bash
git add .
git commit -m "feat: description of your changes"
```

### Commit Convention

We follow conventional commits:
- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test changes
- `chore:` Maintenance tasks

### Testing

Run tests for specific packages:
```bash
cd packages/sdk
npm test
```

Run smart contract tests:
```bash
cd contracts/identity
cargo test
```

## Code Style

- Use TypeScript for SDK and CLI
- Use Rust for smart contracts
- Follow existing code style
- Add comments for complex logic
- Write tests for new features

## Pull Requests

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Ensure tests pass
5. Submit a pull request

## Reporting Issues

When reporting issues, please include:
- Description of the issue
- Steps to reproduce
- Expected behavior
- Actual behavior
- Environment details

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
