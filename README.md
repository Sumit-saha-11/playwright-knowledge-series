# Playwright Knowledge Series

A practical, 30-day Playwright automation learning series created by **Sumit Saha** for manual testers, QA engineers, and developers who want to move from Playwright basics to a complete automation framework.

This repository supports the LinkedIn Playwright 0 to Expert series. Every day adds a focused topic, a beginner-friendly explanation, a small hands-on example, and code that has been run before being shared.

## Purpose of this series

The purpose is to help people learn Playwright automation step by step, without overwhelming them with advanced concepts too early.

The series is designed to:

- Help manual testers understand why and how to automate tests.
- Teach JavaScript and Playwright concepts in simple language.
- Explain unfamiliar terms in words a beginner can understand.
- Show stable automation patterns that work in real projects.
- Help learners build a complete, maintainable Playwright framework.
- Share reproducible GitHub examples instead of theory-only posts.
- Help QA engineers grow confidence through small daily practice.
- Reach more people through one clear LinkedIn post each day.
- Encourage readers to ask questions, share ideas, and improve together.

The main goal is not only to teach commands. It is to help people think like automation engineers: choose strong locators, avoid fixed waits, write clear assertions, organize test setup, find failures through evidence, and run tests reliably in CI.

## How the daily posts work

Each post follows a consistent format:

1. **Problem** - the pain a tester faces.
2. **Solution** - how Playwright helps solve it.
3. **Needs** - tools or packages required.
4. **New words** - plain meanings for unfamiliar automation terms.
5. **How to start** - a first small step and exact commands.
6. **Mindset** - practical habits for reliable automation.
7. **Key takeaways** - the most important lesson.
8. **Visual** - one clear diagram or code example.

The posting routine is simple:

- Post at the same time every day.
- Reply to questions and comments quickly.
- Run every code example before publishing it.
- Keep the code available on GitHub.
- Explain concepts in simple words, like teaching a junior tester.

## 30-Day Playwright Roadmap

The complete roadmap covers JavaScript Playwright concepts from the basics to framework design, debugging, CI/CD, and AI-assisted testing.

### Phase 1: Basics - Days 1 to 3

| Day | Topic | Goal |
|---|---|---|
| 1 | Manual to Automation | Understand why automation helps, what to automate, and what to learn first. |
| 2 | Set up Playwright | Set up Node.js and VS Code, install Playwright, and understand the project structure. |
| 3 | Your First Test | Write a test, run it headlessly or headed, and deliberately break it to understand failures. |

Days 1 to 3 have already been posted.

### Phase 2: Core Skills - Days 4 to 10

| Day | Topic | What you learn |
|---|---|---|
| 4 | Locators | Use `getByRole`, `getByLabel`, `getByText`, and `getByTestId`; understand strict mode, filtering, `first()`, and `nth()`. |
| 5 | Actions, Auto-Waiting and Timeouts | Use `click`, `fill`, `check`, `selectOption`, `hover`, and `press` without fixed sleeps. |
| 6 | Assertions | Write web-first assertions with `toBeVisible`, `toHaveText`, `toHaveURL`, `toHaveCount`, soft assertions, polling, and custom messages. |
| 7 | Hooks, Annotations and Tags | Organize setup and cleanup with hooks, skip known problems, mark slow tests, and select tests with tags. |
| 8 | Test Steps and Attachments | Split tests into readable steps and attach files, notes, screenshots, or evidence to reports. |
| 9 | Fixtures | Create reusable setup with `test.extend`, `use()`, teardown, and shared fixtures. |
| 10 | Page Object Model | Move page locators and actions into maintainable page classes. |

### Phase 3: Build a Framework - Days 11 to 16

| Day | Topic | What you learn |
|---|---|---|
| 11 | Data-Driven Tests and Environments | Reuse test logic with JSON data, environment variables, `.env`, and multiple `baseURL` values. |
| 12 | Config, Dependencies and Global Setup | Configure projects, timeouts, web servers, dependencies, and shared setup. |
| 13 | Reporters and Merged Reports | Use HTML, list, line, dot, JSON, JUnit, blob, and merged reports. |
| 14 | Flaky Tests and Retries | Identify causes of flakiness and understand retries and isolated retry behavior. |
| 15 | CLI Flags and Suite Organization | Use `--grep`, `--last-failed`, `--only-changed`, `--repeat-each`, `--max-failures`, and `--list`. |
| 16 | Browser Contexts and Multi-User Tests | Isolate users with browser contexts and test flows involving different roles. |

### Phase 4: Debug and Evidence - Days 17 to 18

| Day | Topic | What you learn |
|---|---|---|
| 17 | Codegen, UI Mode and Inspector | Record code, clean generated steps, use UI mode, Inspector, and `page.pause()`. |
| 18 | Trace Viewer, Screenshots and Video | Replay failures with traces, capture screenshots or video, and include evidence in bug reports. |

### Phase 5: Real-World Scenarios - Days 19 to 25

| Day | Topic | What you learn |
|---|---|---|
| 19 | API Testing | Use Playwright's request fixture for GET, POST, PUT, DELETE, status, and JSON checks. |
| 20 | Network and WebSocket Mocking | Use `page.route`, responses, aborts, HAR replay, and WebSocket mocks. |
| 21 | Login Once, Roles and Passkeys | Reuse `storageState`, separate user roles, protect auth files, and explore passkey testing. |
| 22 | Parallel Runs, Sharding and Locks | Use workers, `fullyParallel`, shards, shuffle, and locks for shared resources. |
| 23 | Visual and Accessibility Testing | Compare screenshots and ARIA snapshots and add accessibility checks with axe. |
| 24 | Tabs, Iframes, Shadow DOM, Files and Dialogs | Handle popups, frames, shadow selectors, uploads, downloads, alerts, and dialogs. |
| 25 | Time, Location and Mobile Emulation | Control time and geolocation, emulate devices and screen settings, and understand the native-app boundary. |

### Phase 6: Expert and AI - Days 26 to 30

| Day | Topic | What you learn |
|---|---|---|
| 26 | CI/CD with GitHub Actions and Docker | Run tests in GitHub Actions, upload reports, use matrix shards, and run in containers. |
| 27 | Playwright MCP and Test Agents | Understand browser automation through MCP, Playwright agents, and AI-assisted drafting. |
| 28 | Beyond Web Testing | Understand library mode, Electron, Android, component testing, and when to choose Appium. |
| 29 | A Full Framework | Combine tests, page objects, fixtures, data, utilities, configuration, reporters, and CI. |
| 30 | What Is New and Cheat Sheet | Review recent Playwright features and keep a practical commands, locators, and configuration cheat sheet. |

## Current Day 7 Repository Example

This repository currently contains the **Hooks, Tags and Annotations** examples for Day 7.

The example project includes:

- Sauce Demo login tests.
- Inventory and cart tests.
- A complete checkout flow.
- `beforeAll`, `beforeEach`, `afterEach`, and `afterAll` hooks.
- `@smoke` and `@slow` tags.
- `skip`, `fixme`, `fail`, `slow`, custom annotations, and commented `test.only` usage.
- HTML, JSON, JUnit, blob, Allure, and line reporters.
- Chrome project configuration with traces and maximized browser mode.

## How to contribute to the learning

Learners can help the series grow by:

- Running and reviewing examples.
- Opening issues for unclear explanations or broken code.
- Suggesting beginner-friendly improvements.
- Sharing the GitHub repository and LinkedIn posts.
- Posting one learning question or result after completing a day.
- Using the sample code to build their own Playwright framework.

AI-generated drafts should always be reviewed by a tester. The learning series encourages using AI tools as assistants, while keeping human judgment and test quality in the final result.

## Project setup

### Requirements

- Node.js 18 or newer
- npm
- Google Chrome
- Internet access to [https://www.saucedemo.com/](https://www.saucedemo.com/)

### Installation

```powershell
npm install
npx playwright install chrome
```

### Run tests

```powershell
npm test
npm run test:hooks
npm run test:tags
npm run test:smoke
npm run test:slow
npm run test:not-smoke
npm run test:annotations
npm run test:report
```

### Project structure

```text
playwright-knowledge-series/
|-- .gitignore
|-- package.json
|-- package-lock.json
|-- playwright.config.js
|-- README.md
`-- tests/
    |-- hooks.spec.js
    |-- tags.spec.js
    `-- annotations.spec.js
```

## Report locations

- HTML: `playwright-report/index.html`
- JSON: `reports/playwright-results.json`
- JUnit: `reports/playwright-results.xml`
- Blob: `reports/blob-report/`
- Allure: `reports/allure-results/`
- Test artifacts: `test-results/`

## Author and community

Created by **Sumit Saha**.

- LinkedIn: [linkedin.com/in/sumit-saha11](https://www.linkedin.com/in/sumit-saha11)
- GitHub: [github.com/sumit-saha-11](https://github.com/sumit-saha-11)
- Series repository: [github.com/Sumit-saha-11/playwright-knowledge-series](https://github.com/Sumit-saha-11/playwright-knowledge-series)

## Learning principle

> Learn one concept, write one small test, run it, break it, fix it, and explain it in your own words.

This sequence makes the Playwright roadmap practical: each day builds a skill that supports the next day, while the final framework teaches how all parts work together.
