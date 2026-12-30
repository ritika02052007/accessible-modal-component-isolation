# Accessible Modal Component Isolation (ENG-128742)

`npm install`, then `npm run dev`, `npm test`, `npm run lint`, `npm run build`.

## Components
| Component | Props (* required) |
|---|---|
| Button | children*, variant, type |
| Input | id*, type |
| TextArea | id*, rows |
| Spinner | label |
| ErrorText | id*, children* |
| FormField | id*, label*, control*, error |
| EmptyState | title, hint |
| Modal | title*, onClose*, onKeyDown*, dialogRef*, children*, titleId |

Components are stateless. State lives in `App`, `useFeedbackForm` and `useFocusTrap`.

## Accessibility
Labelled dialog, focus trap, Esc to close, focus restore, errors linked to fields, announced loading state.

## Deploy
Import the repo in Vercel; the Vite preset works as is.
