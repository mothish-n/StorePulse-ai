# Interview notes

## 30-second pitch

"StorePulse AI is a concept Shopify app that answers one question for a merchant: what should I fix next? I built the page so visitors can try that idea, not just read about it. Everything is simulated, and the page says so."

## A three-minute walkthrough

1. **Hero.** Point at the pulse: each beat is a simulated order. Pause it, then approve a suggested action.
2. **Demo.** Switch store, add the free shipping threshold. Explain that it raises order value but slightly lowers completion, so the model includes a trade-off.
3. **How it works.** Show the permissions and events: this is how you would build it for real.
4. **Narrow the window.** Show the layout adapting and the mobile menu.
5. **Code.** Open `lib/simulation.ts` and its test.

## Decisions and why

**Why this look?** Merchant tools are usually white dashboards. A solid ultramarine field makes the first screen memorable, and the pulse connects the visual to the product name.

**Why is the demo the centrepiece?** A working control proves more than a claim, and it let me avoid made-up statistics.

**Why no state library?** State is local to each widget. Passing two values from the order feed to the dashboard is all the sharing there is.

**Why canvas for the pulse?** It redraws continuously. Doing that through React state would re-render components many times a second. Canvas with `requestAnimationFrame` avoids that.

**How do the pulse and the dashboard stay in step?** `useOrderStream` lives in `Hero`. It passes the latest order to the canvas and the running totals to the dashboard.

**Why `useDeferredModule`?** The hero paints first. The rest loads as one chunk and renders inside `startTransition`, so React can yield to input. Loading it as one chunk also means links like `/#pricing` scroll to the right place.

**Why native radios for the toggles?** Arrow keys, focus and screen reader semantics work without extra code.

**How is yearly pricing calculated?** Ten months' price for twelve months, in `lib/pricing.ts`, covered by a test.

## Likely questions

**"Make this work with a real store."**
Create the app with Shopify CLI. Embed it with App Bridge, exchange the ID token for an expiring access token on the server, bulk-import with the GraphQL Admin API, subscribe to webhooks, add a web pixel for storefront events, and store data per shop. Handle the three mandatory privacy webhooks (`customers/data_request`, `customers/redact`, `shop/redact`) and verify every webhook signature. Check shopify.dev before quoting specifics, since requirements change.

**"Where is the AI?"**
There is none in this build. In production, rules would detect problems from data and a model would explain them. That keeps the numbers checkable and limits what is sent to the model.

**"How accurate are the projections?"**
They are not forecasts. They apply fixed, visible assumptions to sample data. A real version would need store history and A/B tests.

**"What would you improve?"**
Pre-rendering, a lighter chart approach for mobile start-up time, component and end-to-end tests, and currency and language support.

**"What was hard?"**
Pick something you have personally worked through. Two real ones from this code: keeping figures consistent between the hero and demo for the same store, and stopping the web font from shifting the layout on slow phones.

## Before the interview

- Run it locally and read every file in `lib/`, `hooks/` and `features/hero/`.
- Practise small live changes: add a fourth plan, a new fix to the simulator (with a test), or a new sample store.
- If they ask whether you used AI tools, say so plainly and show what you understand and changed. Check the assignment brief for any rules about this.
