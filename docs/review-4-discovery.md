# Review 4 - Improve: Discovery

**Project:** Wildscape  
**Version:** Discovery (Build A)  
**Owner:** Lekha (@lekhasaravanakumar)  
**Live website:** https://lekhasaravanakumar.github.io/wildscape-group-business/  
**Repository:** https://github.com/lekhasaravanakumar/wildscape-group-business  
**Status:** One individual improvement has been implemented. Outside-peer feedback and retry results still need to be collected.

## Customer task

Imagine you and three friends are planning a weekend getaway. Find unusual places that can accommodate your group, compare their sample nightly prices, and decide which options are worth saving.

## Improvement identified

The original Discovery version showed sample nightly prices on each stay card, but visitors had no way to arrange the results by price. Someone comparing options for a group budget had to scan the cards manually.

This was identified through an individual review of the existing interface. It is not being presented as outside-peer feedback.

## Change made

Added a **Sort by** control to the stay results with three choices:

- Featured, which keeps the original collection order.
- Price: low to high.
- Price: high to low.

The sorting works together with the existing search and category filters. It changes only the order of the matching results. It does not change the saved shortlist or the sample prices.

## Why this helps

A group planning a trip can see lower-cost sample options first or compare higher-priced options without manually scanning every card. This makes the budget part of the discovery task easier while keeping the visual browsing approach.

## Implementation

- Updated `index.html` with an accessible sorting label and select control.
- Updated `script.js` so matching stays are sorted by their sample nightly price.
- Updated `styles.css` so the control fits the existing results layout and can wrap on smaller screens.
- Existing search and category filtering remain available.

## Live-site checks

The following checks were completed by Lekha on the published Discovery website:

- [x] Choose Price: low to high and confirm the sample prices appear in ascending order.
- [x] Choose Price: high to low and confirm the sample prices appear in descending order.
- [x] Change the category filter across the available categories and confirm the matching stays remain correctly sorted by price.

Still to be checked:

- [x] Search for a stay while a price sort is selected and confirm the matching result remains correct.
- [x] Check the sort control on a phone-sized screen and with keyboard navigation.
- [ ] Ask an outside peer to complete the customer task without coaching.
- [ ] Record the peer's actual comments and any point where they got stuck.
- [ ] Ask the peer to retry after the change and record the actual result.

## Demo data and limitations

All accommodation names, prices, and details are fictional class-demo data. Sorting uses the sample nightly prices only. The website does not check real availability, make reservations, or process payments. The shortlist is stored locally in the current browser.

## Links

- [Live Discovery website](https://lekhasaravanakumar.github.io/wildscape-group-business/)
- [GitHub repository](https://github.com/lekhasaravanakumar/wildscape-group-business)
- [Review 3 - Build and Test: Discovery](review-3-discovery.md)
- [README](../README.md)
