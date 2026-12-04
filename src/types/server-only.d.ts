/**
 * `server-only` is provided by Next.js as a build-time boundary. This local
 * declaration lets TypeScript resolve the import without adding a dependency;
 * Next.js aliases it to its server-only guard during the build.
 */
declare module "server-only";
