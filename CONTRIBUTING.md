# Contributing to Bảo Long Scrap Website

Thank you for your interest in contributing to our project! 🎉

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)

---

## 🤝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

---

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.x
- npm >= 9.x
- Git

### Setup Development Environment

```bash
# 1. Clone the repository
git clone https://github.com/cuongvongocfe/baolongscrap.vn.git
cd baolongscrap.vn

# 2. Install dependencies
npm install

# 3. Setup environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# 4. Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 💻 Development Workflow

### Branch Strategy

- `master` - Production branch (protected)
- `develop` - Development branch
- `feature/*` - Feature branches
- `fix/*` - Bug fix branches
- `hotfix/*` - Critical production fixes

### Creating a Feature Branch

```bash
# Update develop branch
git checkout develop
git pull origin develop

# Create feature branch
git checkout -b feature/your-feature-name

# Make your changes...

# Push to remote
git push origin feature/your-feature-name
```

---

## 📝 Coding Standards

### JavaScript/JSX Style Guide

- Use **ES6+** syntax
- Use **functional components** with hooks
- Use **meaningful variable names**
- Write **self-documenting code**
- Add **comments for complex logic**

### File Naming Convention

- Components: `PascalCase.js` (e.g., `ContactForm.js`)
- Utilities: `camelCase.js` (e.g., `formatDate.js`)
- Constants: `UPPER_CASE.js` (e.g., `API_ROUTES.js`)

### Code Formatting

We use **Prettier** for automatic code formatting:

```bash
# Format all files
npm run format

# Check formatting
npm run format:check
```

### Linting

We use **ESLint** to enforce code quality:

```bash
# Run linter
npm run lint

# Auto-fix issues
npm run lint:fix
```

---

## ✅ Commit Guidelines

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `build`: Build system changes
- `ci`: CI/CD changes
- `chore`: Other changes

### Examples

```bash
feat(contact): add phone validation to contact form

fix(api): resolve rate limiting bug

docs(readme): update installation instructions

refactor(components): simplify header component logic
```

### Commit Hooks

Pre-commit hooks will automatically:

- ✅ Run linter
- ✅ Format code with Prettier
- ✅ Validate commit message format

---

## 🔄 Pull Request Process

### Before Submitting

1. ✅ Update your branch with latest `develop`
2. ✅ Ensure all tests pass
3. ✅ Lint your code (`npm run lint`)
4. ✅ Format your code (`npm run format`)
5. ✅ Update documentation if needed

### PR Template

```markdown
## Description

Brief description of changes

## Type of Change

- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing

- [ ] Tested locally
- [ ] Added new tests
- [ ] All tests pass

## Checklist

- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated
- [ ] No console errors/warnings
```

### Review Process

1. At least **1 reviewer** approval required
2. All **CI checks** must pass
3. No **merge conflicts**
4. **Up-to-date** with base branch

---

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

- Write tests for new features
- Maintain test coverage above 80%
- Use descriptive test names
- Follow AAA pattern (Arrange, Act, Assert)

Example:

```javascript
describe('ContactForm', () => {
  it('should validate email format correctly', () => {
    // Arrange
    const email = 'invalid-email';

    // Act
    const result = validateEmail(email);

    // Assert
    expect(result).toBe(false);
  });
});
```

---

## 🐛 Reporting Bugs

### Before Reporting

- Search existing issues
- Check documentation
- Try latest version

### Bug Report Template

```markdown
**Describe the bug**
Clear description

**To Reproduce**
Steps to reproduce:

1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What should happen

**Screenshots**
If applicable

**Environment:**

- OS: [e.g., Windows 11]
- Browser: [e.g., Chrome 120]
- Version: [e.g., 1.0.0]
```

---

## 💡 Suggesting Features

### Feature Request Template

```markdown
**Feature Description**
Clear description

**Problem it Solves**
What problem does this solve?

**Proposed Solution**
How should it work?

**Alternatives Considered**
Other solutions you've thought of

**Additional Context**
Screenshots, mockups, etc.
```

---

## 📞 Contact

- **Email**: info@baolongscrap.vn
- **GitHub Issues**: [Create an issue](https://github.com/cuongvongocfe/baolongscrap.vn/issues)

---

## 📜 License

By contributing, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing! 🙏
