# R2F deployment

## Current direction

R2F is now GitHub-native. The build must not depend on Lovable services.

The application is TanStack Start + Vite + Nitro and is prepared for a standard Node.js deployment.

## Build

```sh
npm install
npm run qa
```

Production build output is expected under `.output/`.

## Run

```sh
npm start
```

Expected server entry:

```text
.output/server/index.mjs
```

## Environment

Use Node.js 22.

Secrets must be injected by the deployment environment. Do not commit credentials.

Future server-only TAKATAK integration configuration will be documented only after the TAKATAK V1 contract is implemented and approved.

## Release gate

A production promotion is blocked until all of the following are known and configured:

1. approved hosting target;
2. production domain/DNS ownership;
3. TLS;
4. server environment/secrets;
5. persistent runtime requirements;
6. health-check URL;
7. rollback strategy;
8. GitHub deployment workflow or hosting-provider Git integration;
9. staging/preview acceptance;
10. owner production approval.

Do not call a preview or build artifact "production".
