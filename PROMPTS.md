

SETUP

- Vite + React (JavaScript), Vitest, React Testing Library, user-event, vitest-axe, prop-types, ESLint (react, react-hooks, jsx-a11y).
- Folders in src: components/atoms, components/molecules, components/organisms, hooks, utils, styles, tests.
- styles/tokens.css holds a monochrome corporate palette, one red error token and a 16px/32px spacing scale. No hex colors in any other file.

PHASE 1: TESTS FIRST
Write tests before any implementation, run them and show that they fail. Cover:
1. Modal opens from a button; has role="dialog", aria-modal and aria-labelledby; focus moves inside, is trapped with Tab/Shift+Tab, and returns to the trigger on close; closes on Esc, close button and backdrop.
2. Form in the modal (name, email, message): missing or malformed input blocks submit, sets aria-invalid, shows a linked error message and a red border.
3. A spinner with role="status" shows during a simulated slow 3G submit; the submit button is disabled meanwhile.
4. Submitted entries appear in a list with the shape {id, name, email, message, createdAt}; an empty list shows "No data found".
5. Script tags, HTML and event-handler strings are removed before input is stored in state.
6. A successful submit logs exactly: [Analytics] User interacted with Accessible Modal Component Isolation
7. No axe violations with the modal open or closed.

PHASE 2: IMPLEMENTATION
- Make all tests pass without weakening or deleting any.
- Atoms (Button, Input, TextArea, Spinner, ErrorText) and molecules (FormField, EmptyState, Modal) are stateless, generic and controlled by props.
- State and side effects live only in custom hooks and one container component.
- Every component has PropTypes, default values where needed and JSDoc comments.
- Simulate the network with a 1.5s delay, with immediate visual feedback on click.
- No dangerouslySetInnerHTML, API keys or personal data.

PHASE 3: QUALITY CHECK
- npm run lint: zero warnings, no unused imports.
- npm test and npm run build: both pass.
- Target a 100 Lighthouse accessibility score: contrast, visible focus rings, labels, landmarks, page title, lang attribute.
- Responsive down to 320px.

PHASE 4: DOCS
- README.md with setup, scripts, component props and accessibility notes.
- PROMPTS.md in the root containing this exact prompt. Append every later prompt I send, unchanged.
- Make the project ready to deploy on Vercel.

At the end, report the test, lint and build results honestly, and list anything you could not verify.  make the project according to this