# Working on InternPath

Use Node 22 and run npm commands from the repository root. Keep one workspace lockfile. Follow README.md for environment setup and use a disposable PostgreSQL database for migrations and seeds.

Keep request schemas in backend/src/modules alongside their services. Check authorization and state transitions on the server. Never send answer keys to students or expose private profile data through public certificate verification.

Add regression tests under backend/tests for behavior changes. Run `npm test`, `npm run db:generate`, and `npm run typecheck`. For UI changes, run both development servers and exercise the affected role on mobile and desktop.

Keep secrets, exported conversations, database dumps and real applicant records out of Git. Use synthetic fixtures. Report skipped checks and avoid modifying production data.
