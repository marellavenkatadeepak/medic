# Function configuration

## Server settings

Set `GOOGLE_API_KEY` in the server secret store for `analyze-organ`, `analyze-report` and `medical-chatbot` before deploying. The FastAPI service and the alternate report handler in `frontend/analyze-report.js` also read this name. The alternate handler is server-side Deno code. Never include the key in a browser bundle.

For report analysis and chat, configure `INSFORGE_BASE_URL` and `ANON_KEY` as well. Use the project’s anonymous client key. Keep administrative credentials out of the verification environment.

Replace compromised credentials at the provider. Redeploy affected services, confirm they use the replacement with synthetic inputs and retire the previous key. Review usage, billing and access policies. Removing a literal from source does not invalidate it or erase earlier revisions.

## Offline checks

From the repository root with Node.js 22 or newer, run `node --test functions/test/configuration.test.cjs`. These checks use stubbed providers and require no credentials.

## Optional integration checks

Run only against a test project you control. In `functions/` copy `.env.example` to `.env` and supply the test project's HTTPS origin and anonymous key. Do not put the Gemini key in this file.

- `node --env-file=.env verify-analyze.js` expects HTTP 400 for a missing file.
- `node --env-file=.env verify-chatbot.js` sends a synthetic message. It can consume quota and create chat history.
- `node --env-file=.env verify-storage.js` requires the existing `@supabase/supabase-js` dependency to be available. It attempts to list and download the first fixture in `medical-reports`. Use synthetic fixtures only. A denial may be correct under restrictive access policies. Never loosen production permissions for this check.

A successful status alone does not validate the content of an AI response or prove that access control works.

