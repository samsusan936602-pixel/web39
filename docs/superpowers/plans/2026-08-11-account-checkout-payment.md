# Account, Checkout, and Payment Marks Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add discoverable account access, a safe front-end payment step, and polished non-duplicated payment marks.

**Architecture:** Header owns account navigation. Checkout keeps the four-stage draft in component-local React state and never persists card details. `PaymentIcons` stays the single reusable SVG presentation component, rendered only where a payment method is relevant.

**Tech Stack:** Next.js App Router, React 19, TypeScript, Tailwind CSS v4, lucide-react, Node assertions.

---

### Task 1: Define regression checks

**Files:**
- Modify: `scripts/payment-icons-test.mjs`
- Test: `scripts/payment-icons-test.mjs`

- [ ] **Step 1: Add failing checks for the requested surfaces**

```js
assert.match(header, /href="\/auth\/login"/);
assert.match(checkout, /\["Contact", "Shipping", "Payment", "Review"\]/);
assert.match(checkout, /cardNumber\.slice\(-4\)/);
assert.doesNotMatch(home, /<PaymentIcons \/>/);
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `node scripts/payment-icons-test.mjs`

Expected: an assertion identifies the absent account link or payment stage.

### Task 2: Make account access available in navigation

**Files:**
- Modify: `components/layout/Header.tsx`

- [ ] **Step 1: Add the user icon import and a login `Link`**

```tsx
<Link href="/auth/login" aria-label="Sign in" className="...">
  <UserRound className="h-5 w-5" />
  <span className="hidden lg:inline">Sign in</span>
</Link>
```

- [ ] **Step 2: Verify the source test passes for the account route**

Run: `node scripts/payment-icons-test.mjs`

Expected: the account-route assertion passes.

### Task 3: Add the payment stage without retaining card data after checkout

**Files:**
- Modify: `app/checkout/page.tsx`

- [ ] **Step 1: Change the step labels and render a Payment stage**

```tsx
{["Contact", "Shipping", "Payment", "Review"].map(...)}
{step === 3 && <PaymentFields form={form} updateForm={updateForm} />}
```

- [ ] **Step 2: Render cardholder, number, expiry, CVC, and billing checkbox**

```tsx
<input inputMode="numeric" autoComplete="cc-number" required value={form.cardNumber} />
<input inputMode="numeric" autoComplete="cc-exp" required value={form.cardExpiry} />
<input inputMode="numeric" autoComplete="cc-csc" required value={form.cardCvc} />
```

- [ ] **Step 3: Mask the card in Review and clear it before confirmation**

```tsx
const lastFour = form.cardNumber.replace(/\D/g, "").slice(-4);
setForm((prev) => ({ ...prev, cardHolder: "", cardNumber: "", cardExpiry: "", cardCvc: "" }));
```

- [ ] **Step 4: Run the source test and TypeScript check**

Run: `node scripts/payment-icons-test.mjs; npx tsc --noEmit`

Expected: both commands exit with status 0.

### Task 4: Simplify and place payment marks

**Files:**
- Modify: `components/payment/PaymentIcons.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Retain a single accessible badge shell and remove improvised text fragments**

```tsx
function PaymentBadge({ label, children }: PaymentBadgeProps) {
  return <svg role="img" aria-label={label}>...</svg>;
}
```

- [ ] **Step 2: Remove the homepage subscription payment row**

```tsx
// Remove the PaymentIcons import and the row in the newsletter section.
```

- [ ] **Step 3: Run source checks and a production build**

Run: `node scripts/payment-icons-test.mjs; npx next build`

Expected: both commands exit with status 0.

### Task 5: Browser verification

**Files:**
- Verify: `components/layout/Header.tsx`
- Verify: `app/checkout/page.tsx`
- Verify: `components/payment/PaymentIcons.tsx`

- [ ] **Step 1: Exercise sign-in navigation**

Open `/`, select the `Sign in` control, and confirm the URL is `/auth/login`.

- [ ] **Step 2: Exercise the checkout stages**

Add one product, visit `/checkout`, fill Contact, Shipping, and Payment, then confirm Review displays only a masked card ending.

- [ ] **Step 3: Capture desktop and mobile screenshots**

Capture the payment stage and header at 1280px and 390px widths, then inspect console output for application errors.
