# Account, Checkout, and Payment Marks Design

## Goal

Make account access discoverable, make the checkout payment stage visible and understandable, and replace the inconsistent custom payment wordmarks with a restrained local SVG set.

## Account access

The header will add an accessible account link to `/auth/login`. Desktop shows a `UserRound` icon with the text `Sign in`; mobile shows the icon beside search and cart. The existing login and registration pages remain the auth destinations and retain their cross-links.

## Checkout

Checkout becomes four steps: Contact, Shipping, Payment, and Review. Payment includes cardholder name, card number, expiry, CVC, and a billing-address-same-as-shipping checkbox. Native constraints and input modes provide basic client-side validation; card values live only in the component state for the duration of the page and are cleared before confirmation. The review step displays only the final four digits. This is a UI-only payment form and does not represent live payment processing.

## Payment marks

Use a compact, local SVG mark set in one shared badge shell. Remove the duplicate homepage payment row; keep the shared component in the site footer and payment step. Marks use plain, faithful color geometry and no improvised `Pay`/`DISC` fragments. Every mark has an accessible name.

## Verification

Run a source-level regression check for account route, four checkout stages, safe card masking, and the shared SVG shell. Build with `npx next build`, then exercise header account navigation and the entire checkout path in a browser at desktop and mobile widths.
