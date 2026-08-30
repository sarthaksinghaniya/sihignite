# Contributing to TECHNEEKX // SIH 2026 Problem Statements

Thank you for your interest in contributing to the **TECHNEEKX SIH 2026 Problem Statements** platform! We welcome contributions from developers, designers, and community members of all skill levels.

---

## 🧭 Code of Conduct

We are committed to providing a welcoming, inclusive, and harassment-free environment for everyone. Please be respectful, constructive, and collaborative in all discussions and pull requests.

---

## 🛠️ How to Contribute

### 1. Reporting Bugs

If you find a bug or issue:
- Search existing [GitHub Issues](https://github.com/sarthaksinghaniya/sih-2026-problem-statements/issues) to verify if it has already been reported.
- If not, create a new issue detailing:
  - Clear title and description.
  - Steps to reproduce.
  - Expected vs actual behavior.
  - Screenshots or browser console error logs if applicable.

### 2. Suggesting Enhancements

Have an idea to improve the F1 telemetry dashboard, search performance, or accessibility?
- Open a feature request issue describing your idea and why it adds value to the platform.

### 3. Submitting Pull Requests

1. **Fork the Repository** and clone your fork locally:
   ```bash
   git clone https://github.com/<your-username>/sih-2026-problem-statements.git
   cd sih-2026-problem-statements/web
   ```

2. **Create a Topic Branch**:
   ```bash
   git checkout -b feature/amazing-feature
   # or
   git checkout -b fix/bug-description
   ```

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Make Your Changes**:
   - Follow the established **Apple iOS × F1 Racing × TechNeekX** design aesthetic.
   - Maintain strict TypeScript type safety.
   - Ensure both English (`/en`) and Hindi (`/hi`) localization keys are updated in `web/messages/`.

5. **Test Your Changes**:
   - Verify that the dev server runs without console warnings:
     ```bash
     npm run dev
     ```
   - Validate production static build:
     ```bash
     npm run build
     ```

6. **Commit & Push**:
   ```bash
   git commit -m "feat(explorer): add new telemetry filter mode"
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**:
   - Submit your PR against the `main` branch.
   - Provide a clear summary of what was changed and attach screenshots for visual updates.

---

## 🎨 Design & Code Standards

- **Aesthetics**: Premium, fast, dark graphite, Apple iOS glassmorphism (`backdrop-blur-2xl`, subtle specular borders), F1 telemetry accents (`#FF2D3D` racing red, `#00D4FF` telemetry cyan, `#16F4A8` speed emerald).
- **Functionality**: Never break existing search filters, routes, URL state parameters, or client-side caching.
- **Accessibility**: Maintain semantic HTML, keyboard navigability (`⌘K`, `Tab`, `Enter`), and contrast ratios.

---

## ⚖️ License

By contributing to this repository, you agree that your contributions will be licensed under the project's [MIT License](LICENSE).
