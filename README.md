# React + Vite

## Portfolio editor setup

The `/admin.html` section uses Firebase Authentication and Firestore. Images are resized in the browser and stored with their records, so Firebase Storage and the paid Blaze plan are not required.

1. In Firebase Console, enable Email/Password sign-in and create the account that will manage the portfolio.
2. Add the Firebase and EmailJS values from `.env.local` to the deployment environment.
3. Deploy the database rules:

```bash
firebase deploy --only firestore:rules
```

Click the settings icon to open `/admin.html` in a separate tab, then sign in with the Firebase account. Create or edit projects and certifications there; changes and uploaded images appear on the public sections automatically.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
