// https://svelte.dev/docs/kit/environment-variables (chatgpt used for finding this page)
import { defineEnvVars } from '@sveltejs/kit/env';
export const variables = defineEnvVars({
  MONGODB_URI: {},
  GITHUB_CLIENT_ID: {},
  GITHUB_CLIENT_SECRET: {},
  BETTER_AUTH_SECRET: {},
  BETTER_AUTH_URL: {}
});