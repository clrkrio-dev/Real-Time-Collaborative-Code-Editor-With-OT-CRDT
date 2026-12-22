# CollabCode development

## First-time setup

Install dependencies for both services:

```sh
npm --prefix ../backend install
npm install
```

## Start the application

From this directory, run:

```sh
npm run dev
```

This starts the frontend and API together. The frontend is served by Vite, and the API listens on port 3001.

To run only the frontend, use `npm run dev:frontend`; API-backed workspace pages still require the backend.

## Demo sign-in

Use the **Continue as demo user** button, or sign in with `demo@collabcode.dev` and any password with at least six characters.
