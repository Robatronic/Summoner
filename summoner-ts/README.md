# Summoner TypeScript workspace

From this directory, use Node.js 24 LTS and npm to install dependencies, check types, build, and run the existing starter.

```sh
npm ci
npm run typecheck
npm test
npm run build
npm start
```

The private workspace discovers packages under `packages/*` and applications under `apps/*` as they are added. The current starter lives in `src/` and compiles to `dist/`.

Extend `tsconfig.base.json` for shared compiler checks. Each project sets its own runtime libraries, ambient types, module settings, and output paths. The starter uses NodeNext and Node.js types. See the [TypeScript development conventions](../docs/typescript-development.md) for the intended workspace layout and package names.

## Agent scaffold

`@summoner/agent` is a private Node.js workspace package. It prints a startup message and exits. Process management is planned.

The root build and type check include the agent. To build and run the agent on its own from this directory, use:

```sh
npm run build --workspace @summoner/agent
npm start --workspace @summoner/agent
```

Run `npm test` from the workspace root to execute Vitest once, or `npm run test:watch` to rerun tests as files change. The agent smoke test exercises the startup message without a build.
