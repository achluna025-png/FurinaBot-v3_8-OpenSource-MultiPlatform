# Contributing to ★Furina✦Fontaine✩⋆｡°

Thank you for contributing to this open-source project under the [MIT License](LICENSE)!

## How to Contribute
1. Fork this repository on GitHub.
2. Create a new feature or bugfix branch:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. Run syntax verification before committing:
   ```bash
   find . -name "*.js" -not -path "./node_modules/*" -exec node --check {} +
   ```
4. Never commit `.env`, Discord bot tokens, or personal user data in `data/*.json`.
5. Open a Pull Request describing your changes.
