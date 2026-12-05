# /terms: new clauses waiting for owner and legal sign-off (P1-31)

**Status (5 December 2026): applied.** The owner approved rewording and adding these clauses (owner decisions, 5 Dec 2026). The reworded versions are live in website/terms.html sections 1, 3, 5, 6, 7, 9, 10 and 11, with the postal address. The drafts below are kept for the record; the live page wins where they differ.

These clauses were drafted for the plain-English rewrite of `website/terms.html`. Each one adds a new legal commitment or right that is not in the terms before 5 December 2026 and is not simply a description of what the code already does. So they are NOT on the live page. Sign each one off (ideally with a lawyer), reword it or drop it. If you add one, put it in `website/terms.html` as a new numbered section, add a line to the "Change log" section, and update the "Last updated" date.

The live page now has 9 sections: 1 Who these terms are with, 2 Your licence and the 5-device limit, 3 Plans, payment and renewal, 4 Refunds, 5 Cancelling your plan, 6 Using Sweepr DeepBlock safely, 7 Your rights and my liability, 8 Change log, 9 The law and how to contact me. Suggested positions for the clauses below are given.

## 1. Price changes (suggested new section after "Refunds", id `price-changes`)

Draft:

> 6-month, annual and Complete Suite plans renew at the same price, as section 3 says. If I change the Monthly price, I will email you at least 30 days before your first payment at the new price. You can cancel before then and you will not pay it.

Note: the first sentence only repeats section 3. The 30-day email notice is a new promise. The 30-day figure came from the audit, not from you. If you will not commit to a number, use "I will email you before your first payment at the new price." Nothing in this repo sends that email; it would be manual or via sweepr_crm. Do not widen this into a general "Price Lock" (P0-31 decision is still open).

## 2. If I stop selling Pro (suggested as a second bullet in "Cancelling your plan", id `ending`)

Draft:

> **Me:** if I stop selling Sweepr DeepBlock Pro, I will email you before Pro stops working. I will refund the part of your plan you have not used.

Note: new commitment (notice plus a pro-rata refund). No notice period is stated on purpose. Add one (the audit suggested 30 days) only if you can keep it. If added, the section heading could go back to "Cancelling and ending your plan".

## 3. When I can suspend a key (suggested new section after "Cancelling your plan", id `suspension`)

Draft:

> I can suspend a licence key if it is sold or shared with other people, or used to get round the licence check or to attack my servers. If your key stops working, email me. I will tell you why. If I suspended it by mistake, I will turn it back on.

Note: a new suspension power, plus new promises to explain and to reinstate. The current terms only say the licence is "revocable" and list restrictions. Confirm sweepr_crm can disable a single key. The draft does not promise an automatic email, because nothing in this repo sends one.

## 4. Changes to these terms (suggested to replace the "Change log" section, keeping the log line)

Draft:

> I may update these terms when the law or the product changes. I will change the date at the top of this page. If a change affects what you pay or what you get, I will email you before it applies to you.

Note: the current terms have no change clause, so both the right to change the terms and the promise to email first are new. The live page keeps only a dated change log, which just records what happened.

## 5. Fuller liability wording (suggested to replace section 7 "Your rights and my liability")

Draft:

> Your legal rights as a consumer still apply. Under UK law, digital content you pay for must be of satisfactory quality, fit for purpose and as described. Nothing in these terms takes those rights away.
>
> I cannot promise that Sweepr DeepBlock will block every ad or work on every site.
>
> If something goes wrong, the most I will pay you is what you paid me in the 12 months before it happened. This limit does not apply where the law does not allow it, such as death or injury caused by my negligence, or fraud.

Note: this changes the liability terms. It drops the "as is / as available" disclaimer and names the statutory examples. The live section 7 is a plain restatement of the old clause instead (consumer rights still apply; otherwise "as it is" as far as the law allows; 12-month cap; no cap where the law does not allow one). The draft above is probably closer to what the Consumer Rights Act 2015 lets you rely on, but it is legal text, so a lawyer should choose.

## 6. Express consent to immediate supply (suggested in section 3 "Access starts straight away" bullet)

Draft (the extra sentence):

> By paying, you ask me to start Pro straight away.

Note: this is a consent clause under the Consumer Contracts Regulations 2013 (reg. 37). It has a legal effect, so it is not on the live page. The live page says only what happens: the key is ready as soon as you pay (checked: the checkout success page shows the key), and you still keep the 14-day refund. Checkout (`website/order.html`) shows "You get access straight away. You can still ask for a full refund within 14 days." Confirm Pro is available straight after payment for card, wallet and PayPal, and that you are happy to keep the 14-day refund even though access starts at once.

## Still needed regardless (not a drafted clause)

- **Postal address.** A UK sole trader selling online must give a geographic address (Consumer Contracts Regulations 2013; E-Commerce Regulations 2002). Add it to section 9, for example "My postal address is: <address>." Nothing was invented.
- **Date.** If you deploy after 5 December 2026, change the "Last updated" date and the change-log date to the deploy date.
