import { registerHooks } from "node:module";

// The production bundler accepts extensionless TS imports. Mirror resolution for
// Node's built-in test runner without adding a second transpiler dependency.
registerHooks({ resolve(specifier, context, nextResolve) {
  if (context.parentURL?.endsWith(".ts") && /^\.\.?\//.test(specifier) && !/\.[a-z]+$/i.test(specifier)) {
    return nextResolve(`${specifier}.ts`, context);
  }
  return nextResolve(specifier, context);
} });
