# Roadmap Journal

Tracking my journey to becoming a full-stack web developer through Phase 1.

## Lesson 1.1: Setup & Environment

### Versions

- **Node.js:** v26.13.0
- **Git:** v2.55.0.windows.2

### Terminal Commands Learned

1. `pwd` — Prints the current working directory path.
2. `ls -la` — Lists all files in the current folder, including hidden files.
3. `mkdir -p` — Creates a new directory (and parent directories if needed).
4. `touch` — Creates a new empty file.
5. `history` — Shows a list of previously run terminal commands.

### VS Code Shortcuts I Will Use

1. `Ctrl + Shift + P` — Opens the Command Palette to quickly search settings and actions.
2. `Ctrl + ~` (or ``Ctrl + ` ``) — Toggles the integrated terminal open and closed.
3. `Alt + Up/Down Arrow` — Moves the current line of code up or down.

## My Rules for Learning With AI

1. **Never copy-paste code blindly:** I must understand every line before adding it to a repository.
2. **Demand hints, not answers:** I will use AI as a tutor that provides guidance, not as a shortcut to bypass problem-solving.
3. **Debug first, ask second:** I will try to read error logs and troubleshoot independently before prompting an AI.
4. **Use templates for structure:** I will rely on structured prompts to keep AI responses focused and educational.
5. **Document the struggle:** My learning logs must reflect actual blockers so I can track my growth.
6. **Verify behavior:** Every code fix must be tested locally via the terminal or Node before committing.
7. **Maintain file hygiene:** Keep configs, logs, and lessons organized in their designated paths.
8. **Keep ownership of the roadmap:** The AI assists, but I am the one writing the code and building the portfolio.
9. **Isolate complex logic:** When facing tough bugs, I will break them down into smaller test scripts.
10. **Reflect regularly:** Use commit messages and markdown logs to capture the "why" behind technical decisions.

## Section 2: HTML & CSS Essentials

### 2.1 Semantic CV Structure

- Built a standards-compliant, accessible personal CV using native HTML5 elements (`<header>`, `<main>`, `<section>`, `<nav>`).
- Implemented robust form elements with semantic `<label>` wrappers, input types, and browser validation rules (`required`).

### 2.2 CSS Styling Essentials

- Established a custom design system using **CSS Custom Properties (`:root`)** for color palettes and typographic hierarchy.
- Applied responsive max-width layout constraints, surface card styling, and custom navigation button states.
- Utilized modern **CSS Nesting** and pseudo-classes (like `:not([type='checkbox'])`) to cleanly style complex form components.

### 2.3 CSS Layouts (Flexbox & Grid)

- Built a fully responsive book catalogue using **CSS Grid** track sizing functions (`repeat(auto-fit, minmax(220px, 1fr))`) for automatic column wrapping.
- Implemented **Grid** and **Flex** nesting inside cards to have a vertical, linear card view.
- Implemented **Flexbox** for clean header and navigation alignment.
- Added responsive **media queries** (`@media`) to adapt layouts and navigation stacking for mobile viewports.

## Section 3: Modern Java Script - the Core

### 3.1 Variables, Types & Operators

- Built a Smart Bill Splitter and implemented everything in integer paisa.
- Used **Intl.formatNumber()** to properly format my currency.
- Made sure that the leftover money and floating points are taken care of by using **Modulus %** operator.
- Handled edge case like **0 people** by using ternary operator.

### Lesson 3.2 — Control Flow, Functions & Testing (`utils.mjs`)

- Built a set of pure utility functions in `lesson-3-2/utils.mjs` using ES module exports (`.mjs`) and tested them with Node's built-in test runner (`node --test` and `node:assert/strict`):
- **`isPrime(n)`**: Checks primality using early guards for non-integers and numbers `< 2`, plus trial division with a `6k ± 1` step.
- **`fizzBuzz(n)`**: Returns an array sequence from `1` to `n` replacing multiples of 3, 5, and both with `'Fizz'`, `'Buzz'`, and `'FizzBuzz'`.
- **`clamp(n, min, max)`**: Constrains a number within `[min, max]` bounds.
- **`formatPKR(paisa)`**: Formats integer paisa amounts into `en-PK` currency strings (normalizing non-breaking spaces so strict assertions stay predictable).
- **`capitalizeWords(text)`**: Capitalizes words while keeping minor words lowercase after the lead word and guarding empty strings.
- **`isPalindrome(text)`**: Checks palindromes after stripping non-alphanumeric characters and normalizing case.

### Lesson 3.3: Scope, Closures, and the Call Stack

- `createCounter()` — factory returning an incrementer with private closure state.
- `once(fn)` — executes `fn` on the first call only and returns the saved result afterward.
- `memoize(fn)` — caches return values by `JSON.stringify(args)` and skips recomputation on hits.
- `debounce(fn, ms)` — resets a closure-stored `timerId` so `fn` runs only after `ms` of quiet time.
- Loop fixes — resolved the `var` + `setTimeout` stale-closure bug using `let` and a per-iteration closure helper.
