# Savings decisions

## Product boundary

Rates shows the filtered distribution, median and middle half of the comparable rate rows in Sort. The compact preview skips sorting. Market uses the suitability-filtered event ledger. Each day counts an institution once, even if it moved in both directions. A blank day without a complete ledger and adjacent observations is unavailable. An observed count on an incomplete day is partial.

The product map distinguishes source presence from approval. Its axes cover eligibility, limits, fees, terms, pricing and features. A linked document still needs checking. Fee groups reference the original fee entries and can overlap. No missing fee is counted as free. The optional AR-local disclosure inventory identifies deposit mentions and warnings. It cannot authorise transfers.

## Saved and the next qualifying month

The scenario only covers existing individual accounts. Start with an exact saved bonus tier. The planner uses a separate external AUD reserve, the lowest applicable transfer limit and the slowest calendar-day settlement allowance, including weekends, holds and holidays. One electronic transfer reaches each linked transaction account in turn. Only settled funds can move again. The entire reserve returns to the origin within the month. The savings balances stay in place.

For each bank, enter the principal eligible for the selected tier, the **incremental annual bonus** confirmed with the bank, expected eligible settled activity and extra costs including incremental purchase expense. A bonus component and a total advertised rate have different meanings. The app never adds an unverified advertised rate to the base. Only include accounts that would miss the full bonus without the additional deposit. Other ongoing deposits, joint arrangements, multiple tiers and automatic waivers require separate assessment.

The schedule is conditional on the holder checking current terms, eligibility, cutoffs, transfer permissions and all other requirements. No payment, bank sign-in, account identifier, stored activity or transfer instruction is sent anywhere. The calculator has no background payment task.

For every feasible subset, the shared reserve equals the largest monthly minimum. Each account has one inbound leg. The final leg returns the money. The model uses one bank per issuer, a uniform per-leg expense, a uniform days-per-leg allowance, a 365-day simple-interest convention, no earnings in transit and one reward month per stop. It deducts extra account costs, transfer charges and forgone reserve interest. The best positive result wins. Ties prefer fewer transfers and then less cash. The result compares with missing all selected bonuses. It is a scenario for one cycle, not a guaranteed rate, an optimisation of arbitrary split transfers, or a recommendation to open products.

When more than one transfer count is feasible, the chart shows the highest net at each count and the zero-transfer baseline. Inspecting a bar shows the linked accounts, reserve and difference from the best feasible outcome. This does not change the proposed schedule. Missing counts indicate that no route of that length satisfies the inputs.

### Review register, 16 December 2026

| Exact first tier | Destination | Calendar test | Reward period |
| --- | --- | --- | --- |
| [BOQ Future Saver](https://www.boq.com.au/personal/bank-and-save/future-saver) | linked Everyday | $1,000 external Australian deposit and 5 qualifying settled transactions, monthly criteria waived at ages 14–17 | following month |
| [BOQ Smart Saver](https://www.boq.com.au/personal/bank-and-save/smart-saver) | linked Everyday | $1,000 external Australian deposit and 5 qualifying settled transactions | following month |
| [Great Southern Bank Home Saver](https://www.greatsouthernbank.com.au/banking/savings-accounts/home-saver) | Everyday Edge | $2,000 external electronic deposits and 5 processed Visa Debit purchases before the final day | same month |
| [Great Southern Bank Goal Saver](https://www.greatsouthernbank.com.au/banking/savings-accounts/goal-saver) | Everyday Edge | $500 external electronic deposits and 5 settled Visa Debit purchases before the final day | same month |
| [BCU Boss Saver](https://www.bcu.com.au/important-information/terms-and-conditions/savings-accounts--access-channels/) | BCU Access | $500 external deposit and 5 eligible cleared Visa transactions on the linked account | same month |
| [P&N Savvy Saver](https://www.pnbank.com.au/important-information/terms-and-conditions/savings-accounts-and-access-channels/) | & Transaction | $500 external deposit and 5 eligible cleared Visa transactions on the linked account | same month |

BCU and P&N require the primary member and a qualifying link at month end. Cash, SWIFT, telegraphic and same-institution transfers are excluded. Both [belong to Police & Nurses Limited](https://www.bcu.com.au/corporate-information/financial-claims-scheme/). Only one can be included in a route. Each bundle has a $100,000 bonus ceiling in the signed-off wording rather than a numeric tier in the feed. The row term and all six deposit clauses must match the reviewed fingerprint.

[BOQ’s deposit and activity definitions](https://www.boq.com.au/personal/help-and-support/faqs/myboq-saver-faqs) distinguish external transfers from eligible transactions. A transfer never increments the purchase count. Great Southern Bank excludes telegraphic transfers. Its card activity test excludes cash withdrawals. Do not use the route for payroll-only, fresh-funds, net-growth, restricted withdrawal or unknown conditions.

Templates require the current Hobart edition, exact verified publication and row identity, one complete provider observation, exact product and tier, matching age bounds and a bank terms link. The SHA-256 fingerprint covers the row term, legacy deposit wording and source pointers, and the corresponding standardized conditions, including scope, parsed bounds, wording and provenance. Object keys are canonicalized. The two representations must agree on the current source hash when clauses exist. Collection dates, quoted rates, generated IDs and the source hash itself stay outside the fingerprint.

The planner checks these standardized conditions even if the general product reader cannot admit other parts of the record. They can block a scenario. They never establish transfer eligibility on their own. Changed or ambiguous evidence stops the route. A new inventory must agree. Links can change without a CDR wording change, so user confirmation remains necessary. Expanding the register requires bank evidence, boundary tests and replay of the actual immutable publication.

## Switching

For a conditional offer, enter the new effective rate assuming every reward is earned. The optional missed-month chart needs the effective rate without the reward. It compares the first-year net difference against staying for every possible count of missed reward months. The band covers the different lengths of those months after transfer delay. The lower end loses the longest earning months first. The upper end loses the shortest first. The first possible loss is the first count with a negative lower bound. A loss in every case requires a negative upper bound. This is a sensitivity test for a flat principal and constant alternative rates. It does not predict eligibility or future returns.

The switch scenario uses entered effective rates and the same principal held for a year. Each monthly sample uses rounded elapsed days out of 365. The alternative earns nothing during the transfer delay. Opening, moving, switching and closing costs apply once. The new monthly fees less the old monthly fees apply at each month end. The chart shows the cumulative after-cost difference relative to staying. Recovery is the first month-end from which the difference stays non-negative through month 12. Include linked-account costs in the corresponding fields. Unknown values keep the net estimate unavailable until entered or explicitly confirmed zero. Results are before tax and exclude compounding, future rate changes and balance changes.
