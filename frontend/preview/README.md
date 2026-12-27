# MediChain AI research preview

The public preview uses the same role selector and research links as the application. It contains no registration, wallet integration, API calls or patient data. The conference lists the paper as accepted. This preview makes no claim of clinical readiness.

From the frontend directory, install the locked dependencies with `npm ci --legacy-peer-deps`, then run `npx next build preview`. Serve only `preview/out` from a static host at its domain root.

Check that both role buttons change the three steps, the research link scrolls to the paper, and the PDF and conference links open. Use the full application build for registration and local integration tests.
