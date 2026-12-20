# Review 2 - Plan: Discovery

**Project:** Wildscape  
**Version:** Discovery (Build A)  
**Owner:** Lekha (@lekhasaravanakumar)  
**Target customer:** Friends planning a weekend getaway  
**Status:** Working plan. Build and testing results will be added after implementation.

## Customer, goal, and successful outcome

**Customer:** A group of friends planning a weekend getaway. They want somewhere different from a standard hotel, but need to know whether a stay can fit their group and whether the estimated cost is reasonable.

**Goal:** Help visitors discover unusual accommodations through photos and experience-based categories, then inspect and shortlist options.

**Successful outcome:** A visitor can browse unusual stays, open a listing, check its guest capacity and demo nightly price, save interesting stays, and select two stays for a basic comparison.

**Main customer task:**

> Imagine you and three friends are planning a weekend getaway. Use Wildscape to discover two unusual places to stay, check that each can accommodate four guests, and compare their estimated nightly prices and features.

## Two approaches considered

### Approach A: Discovery

Visitors begin with photography, accommodation categories, and curated stay cards. They can explore before choosing a destination. Listing details and a shortlist help them move from inspiration to a decision.

**Strength:** Makes unusual stays easy to discover and gives the brand a distinctive identity.

**Risk:** Practical group details may be harder to find if they are hidden too far inside a listing.

### Approach B: Search and comparison

Visitors begin with practical filters such as location, guest count, and budget. Results emphasize capacity, price, sleeping arrangements, and side-by-side comparison.

**Strength:** Helps groups narrow down options quickly.

**Risk:** Could feel like a standard rental search site and make discovery less engaging.

### Planned distinction between versions

Lekha is responsible for Discovery. Victoria is responsible for Comparison. Both versions address the same customer and task, but use different starting points and layouts. Victoria's version and contributions will be documented by Victoria.

## Discovery page structure

The first build is a responsive single-page website with these sections:

1. **Header and navigation:** Wildscape identity and links to Explore, Our approach, and Shortlist.
2. **Hero:** Main message, short explanation, and an Explore stays action.
3. **Category browsing:** Treehouses, glass cabins, domes, and tiny homes.
4. **Explore stays:** Accommodation cards with photo, name, region, category, guest capacity, and sample nightly price.
5. **Stay details:** A detail dialog with description, capacity, sleeping arrangement, and sample nightly price.
6. **Shortlist and comparison:** Save stays and select two to compare their basic details.

## User stories owned by Lekha

1. As a traveler, I want to browse different types of unusual accommodations so I can discover interesting places for my weekend getaway.
2. As a traveler, I want to filter stays by category so I can narrow the options to experiences that interest my group.
3. As a traveler, I want to open a stay and see its guest capacity, sleeping arrangement, and estimated price so I can decide whether it could work for four friends.
4. As a traveler, I want to save interesting stays and compare two of them so my group can discuss the options.

## Features and acceptance checks

| Feature | Acceptance check |
|---|---|
| Category browsing | Selecting a category shows matching stays; All restores the full list. |
| Search | A visitor can search stay names and regions. |
| Stay cards | Each card shows the stay name, category, region, capacity, and clearly labeled demo price. |
| Stay details | View Details opens additional information, including sleeping arrangements. |
| Shortlist | A visitor can save and remove stays. Saved choices remain in the same browser after refresh. |
| Compare | A visitor can select up to two stays and see their capacity, price, region, and sleeping details together. |
| Responsive layout | Main content and controls remain usable on a phone-sized screen. |
| Accessibility | Controls have labels, keyboard focus is visible, and dialogs can be closed using the keyboard. |

## Tools

- **HTML:** Page structure and content.
- **CSS:** Visual design, layout, and responsive behavior.
- **JavaScript:** Search, category filtering, details, shortlist, and comparison.
- **localStorage:** Saves the demo shortlist in the same browser. This is local demo storage, not a user account or cloud database.
- **GitHub:** Stores the project files and history.
- **GitHub Pages:** Intended publishing platform. The repository's Pages setting must be enabled before a live URL is available.

## Demo data and privacy

All accommodation names, locations, descriptions, capacities, and prices in this prototype are fictional sample data created for the class demonstration. They do not represent real availability or booking quotes. The site does not process payments or make reservations.

The shortlist uses browser localStorage on the current device and browser. It is not sent to a server. A visitor using another browser or device will not see the same saved shortlist.

## Testing plan

Ask someone who has not been coached through the site to complete the main customer task: find two stays for four friends, check capacity and estimated nightly price, save them, and compare them.

Record:
- Whether they can find the categories and stays.
- Whether they understand that prices are sample data.
- Whether they can find capacity and sleeping details.
- Whether they can save and compare two stays.
- Where they hesitate or need help.
- Their actual comments and any resulting changes.

Also check the page on a phone-sized screen, navigate with a keyboard, test the dialog controls, and refresh the page to confirm the shortlist is retained in the same browser.

## Ownership and contribution record

### Lekha - Discovery

- Planned the Discovery approach based on the Review 1 competitor research.
- Defined the Discovery page structure and user stories above.
- Responsible for implementing and testing the Discovery version.
- Will document actual testing, feedback, and changes after they happen.

### Victoria - Comparison

Victoria's Comparison plan, implementation, testing, and contribution record must be added by Victoria. They are intentionally not written here on her behalf.

### Shared decisions

Both teammates should agree on the target customer, main task, how the two versions will be tested, and which version is selected for improvement. Each teammate should record their own work separately.

## Status

This document records the plan, not proof that every feature has been tested or that the site is live. Add real testing observations, decisions, and links after completing those steps.
