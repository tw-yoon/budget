# Changelog

Versions are `MAJOR.MINOR.PATCH`, and they number **releases, not commits**: a
version is something you can install, so it changes when the published version
does, not every time main moves. Work lands under Unreleased and is given a
number at the moment it is published. A release carrying new features moves the
middle number; one carrying fixes and small changes moves the last.

Still `0.x`: the database schema changes between releases (migrations run on
update), so nothing here is a stability promise.

## Unreleased

## 0.17.2 — 2026-12-12

- Web: drag accounts by the grip on the left of each row to reorder them
  within their group on Accounts (the Transactions account filter follows
  the same order), and drag banks to reorder them in Settings → Connections.
- iPhone: Edit on Accounts and on Settings → Connections drags accounts and
  banks into a new order. The order is saved on your Mac, so the web and the
  phone always show the same one.

## 0.17.1 — 2026-11-05

- Web: the subcategory box is now a dropdown listing every subcategory of the
  chosen category, so a transaction that already has one can be switched to
  another; "New subcategory…" types a new one. Same on Venmo, Zelle and Rules.
- Web, Transactions, Venmo and Zelle: hovering a row no longer turns it the
  same color as the dropdowns and buttons in it.

## 0.17.0 — 2026-10-29

- Flag a transaction to come back to it later. On the web, click the flag
  next to its number; on the iPhone, long-press the row or tap the flag on its
  screen. "Flagged only" in the filters lists just those. A flag set while a
  transaction is pending stays when it posts.

## 0.16.2 — 2026-10-29

- iPhone: pinch out on the cash-flow diagram to see every category and
  subcategory with its name; pinch in to go back.

## 0.16.1 — 2026-10-29

- A category or note you set on a pending transaction now stays when it posts.
- A transaction the bank sorted into a subcategory shows it as
  "Category > Subcategory" in the ledger, opens with it filled in when you
  edit it, and counts under it in Analytics.
- In the cash-flow diagram, a category's subcategories no longer add up to
  more than the category itself when it had refunds.

## 0.16.0 — 2026-10-25

- The web app has a new look that matches the iPhone app: the system font,
  rounded grouped panels, a Mac-style sidebar with icons, and Apple's colors
  in light and dark.
- Choosing Light or Dark in Settings now applies to every part of the page,
  even when the Mac is set to the other one.
- Transactions has a Detailed view: bigger rows with the merchant's logo,
  the bank's own description, your note and the weekday.
- Venmo and Zelle payments can be given a subcategory, like in the ledger.

## 0.15.3 — 2026-10-25

- "Transfer In" and "Transfer Out" are merged into one "Transfer"
  category. Money tagged "Transfer In" (a Venmo from family, say) no longer
  counts against spending like a refund and pulls the spending graph down.

## 0.15.2 — 2026-10-24

- A statement credit counts toward the month of the purchase it paid back,
  not the day it posted: a purchase on the 31st refunded on the 1st now fills
  the earlier month, leaving the next month's credit open.
- Notes on each credit (web and iPhone), for memos on where to use it.

## 0.15.1 — 2026-10-16

- Rotating quarters can also cover Utilities, Home Improvement, Superstores,
  Online Marketplaces, Fitness Clubs, Hotels and Movies & Streaming TV.

## 0.15.0 — 2026-10-16

- Ledger search (web and iPhone) also finds amounts ("12", "$4.50"), dates
  ("10/5", "Oct 5", "September"), row numbers ("#42"), notes, categories,
  Venmo names and account names.
- iPhone app: a credit page lists the keywords its credits match on. Add,
  edit or swipe to remove one; words too generic to match, like "credit"
  alone, are refused.
- Statement credits that Plaid marks as transfers now count toward their
  credit. Before, a credit tracked by name could stay at $0 even after the
  reimbursement posted.
- iPhone app: perks fill themselves from statement credits. A credit page
  lists each credit that counted and the purchase it paid back; pick or
  unlink a purchase, detach a credit, or add one by hand. Pairing a credit
  with its purchase nets that purchase in spending, like a refund.
- iPhone app: Benefits → To Review asks about credits the app can't place
  (or a second credit after a perk is already used for the month). A yes is
  remembered, so the next one fills in on its own.
- iPhone app: Settings → Perk Reminders sends a notification a week before
  a perk's month, quarter or year ends with money left on it.
- Rotating quarterly rates: enter a quarter's bonus on the iPhone card
  page (categories, merchants, excluded merchants like "not Walmart", and a
  cap). Earnings count it only for purchases in that quarter, up to the cap,
  at whichever is higher of the bonus and the card's normal rate. Best Card
  uses the current quarter.
- iPhone app: the top of Benefits → Cards says when a quarter needs setting
  up or activating, and lists perks ending within a week with money left,
  no notifications needed.

## 0.14.0 — 2026-10-15

- Settings → Categories has a Map view that draws a line from each Plaid
  label to the category it lands in. Plaid labels not mapped to any category
  are offered and highlighted, with example transactions for each.
- Venmo suggestions use Plaid's own names: rent notes suggest Rent and
  Utilities instead of Housing, and shopping notes suggest General
  Merchandise instead of Shopping.
- iPhone app: on a card's page, Statement Credits now sits right under
  Credits vs. Annual Fee, above Earning Rates.

## 0.13.0 — 2026-10-11

- iPhone app: edits show at once. Setting a transaction's category, linking
  or unlinking a refund, adding or removing a split, renaming or deleting a
  category, and switching a rule on or off change the screen straight away;
  if the Mac refuses, the old value comes back with the reason.
- iPhone app: the amount fields for a split, a subscription, a credit limit
  and a spending limit accept a decimal comma (`12,50`), as the Benefits
  fields already did. Before, a phone set to a region that writes decimals
  that way couldn't save them.
- iPhone app: the automatic reinstall only builds `main` with nothing
  uncommitted in `ios/`. Otherwise it waits and tries again 3 hours later,
  and the "about to stop opening" alert says to put the folder back on main.
  `bash scripts/phone.sh install --main` makes the same check for a one-off
  install, and Settings → Update iPhone now uses it; plain `install` still
  builds whatever is checked out.
- Saving your banks' Plaid keys can no longer leave their file half written
  if the Mac crashes or the disk fills mid-save. Before, that would have
  meant linking every bank again.

## 0.12.4 — 2026-10-10

- iPhone app: `bash scripts/phone.sh setup` puts the app on a new iPhone step
  by step. It finds your Team ID, fills in your Mac's address and access
  token, and turns on automatic reinstalls; when it needs you it says
  exactly where to click and waits.

## 0.12.3 — 2026-10-10

- iPhone app: the connection card lines up with the dot and the boxes below
  on the right instead of sticking out past them, and its corner follows the
  dot's curve.

## 0.12.2 — 2026-10-10

- iPhone app: the connection card now sits and curves exactly like the
  system menu a toolbar button opens: top on the dot's circle, 8 points past
  it on the right, with the menu's 32-point corners.
- Bank transactions show their own date. West of UTC (all of the US) they
  showed a day early, and a purchase on the 1st counted toward the previous
  month in Analytics and toward the previous period of a card credit. Fixed
  on the web and the iPhone app.
- Syncing several banks at once no longer fails part-way with two
  transactions given the same number; a Venmo import during a sync can't
  either.
- Sync and Venmo import are about 4–5 times faster, and Rules → Apply now
  is many times faster on a large history. Each also saves all or nothing,
  so an interrupted one leaves nothing half-done.
- Venmo, Zelle and the "link a purchase" picker show a bank category under
  the name it is mapped to in Settings → Categories, as the ledger does.
- iPhone app: lists with many dates draw faster.

## 0.12.1 — 2026-10-09

- iPhone app: the connection card opens exactly over the dot on Accounts; on
  a real phone it sat a little low and to the left.

## 0.12.0 — 2026-10-09

- iPhone app: haptics when a save works or fails and on segment switches; Analytics
  reopens on the range last picked, and the ledger on the row you were at.
- iPhone app: Venmo, Zelle, Categories, Rules and Connections open instantly
  with last time's data; placeholder rows instead of spinners while a list loads.
- Update iPhone: when it fails because Xcode is signed out of your Apple ID, or
  the Mac can't see the phone, it now says so and how to fix it, instead of
  "Build failed".
- iPhone app: a coloured dot at the top of Accounts shows whether the phone
  can reach your Mac — green when connected, red when it can't, orange when
  the access token was refused. Tap it to see how fresh the data is or what to
  check.
- iPhone app: screens load with about a sixth of the data. The server now
  compresses what it sends the phone (Next.js compresses pages, not API
  answers).
- Update iPhone: in Settings → Updates on the web, or Settings → About on the
  iPhone, the Mac rebuilds the iPhone app and installs it on the paired phone.
- iPhone app: reinstalling from the Mac now really renews the 7 days. Before,
  the Mac kept re-signing with its first signature, so the app stopped
  opening 7 days after the first install however often it was reinstalled.
  `phone.sh install` now says the actual last day.
- iPhone app: going back to one of your last ten ledger searches or filter
  settings shows its results at once, then refreshes them.
- iPhone app: with Pro Mode on, Settings → Load Times shows how long each
  screen took to load on this phone, split into server, network and reading
  time. The server now reports its own share in a `Server-Timing` header.
- Updates from the app: Settings → Updates on the web and Settings → About on
  the iPhone show when a new version is out, with an Install button. Budget
  stops for about a minute and comes back on the new version.
- Budget can start when you log in: `./Budget.command --login on` (or `off`).
  The installer asks.
- iPhone app: Settings → About shows your Mac's version, says when the Mac is
  newer than the app, and shows when this install stops opening.
- The launcher numbers its steps and runs one launch or update at a time.

## 0.11.0 — 2026-10-04

- iPhone app: opens instantly with the data from last time, then refreshes in
  the background. The saved data is cleared when you change the server or the
  access token.
- iPhone app: when it can't reach your Mac it says what to check (Tailscale,
  the Mac awake, Budget running), with a Retry button; with saved data
  showing, a short banner says so instead.
- New one-paste installer for friends: it installs what Budget needs, downloads
  it, asks for the Plaid keys and starts it. The README offers it first; the
  step-by-step guide is still there.

## 0.10.0 — 2026-10-04

- The setup guides (this README and `ios/README.md`) are rewritten as plain
  step-by-step instructions: where to download each app, what to paste into
  Terminal, what you should see, and how to fix common errors.
- The Mac can reinstall the iPhone app on its own over Wi-Fi before the free
  Apple ID's 7 days run out: `bash ios/scripts/phone.sh schedule on`.
- iPhone app: the bottom of every page now scrolls clear of the tab bar, and
  the ledger's last row clears the search field, at every text size.

## 0.9.1 — 2026-10-03

- The iPhone app shows the release's version (it said 0.1.0), and from now on
  it moves with every release.

## 0.9.0 — 2026-10-03

- The iPhone app is published, in `ios/`. It covers Accounts, Activity (the
  ledger, Venmo and Zelle), Analytics with Subscriptions, Benefits and
  Settings, all through the same server. Build it with Xcode on your own Apple
  ID; README → "iPhone app" says where to start.

## 0.8.0 — 2026-10-03

- Budget only accepts connections from the Mac it runs on and, with the access
  token, from your tailnet. Find the token under Settings → Remote Access;
  other browsers ask for it once. Devices on your Wi-Fi can no longer reach
  Budget directly, and web pages on other sites can no longer make changes
  through your browser. README → "Using Budget from another device" has the
  Tailscale setup.
- Disconnecting a bank keeps its history. Its accounts stay on Accounts,
  greyed and marked "Disconnected · as of <date>", but count toward no total;
  its transactions stay everywhere they were. Under Settings → Connections a
  connected bank also offers Delete…, which disconnects it and removes
  everything it recorded; a disconnected bank offers Delete History….
- Reconnecting a bank no longer leaves its history twice. Under Settings →
  Connections a disconnected bank offers "Merge into <bank>…" when a bank of
  the same name is connected: it pairs the old accounts with the new ones and
  lists the transactions both connections recorded, then merges what you tick.
  Merged accounts and transactions keep your names, categories, splits, links
  and notes. A copy of the database is saved to prisma/backups first. The
  connected bank keeps a "Review duplicates…" for history that arrives later.

## 0.7.0 — 2026-09-26

- Best card by category shows card images: the category on top, the best
  card's image beneath it with its name and rate beside it on one line, and
  the two runners-up as small images with their rates under the name.
- A card's image under Benefits is added or removed from a button on its
  top-right corner — × to remove, + to add — shown while the card is hovered,
  in place of the Replace and Remove links beneath it.
- A name given an account on Accounts now shows on its ledger rows and on
  its linked card under Benefits, instead of the bank's ("CREDIT CARD").
- The start page is gone: the app opens on the ledger, and the BUDGET logo
  goes there too.
- Settings → Categories lists Plaid's own subcategories (the detailed label a
  transaction shows until you categorize it by hand) under their category, and
  they can be renamed there. Renaming one relabels those transactions without
  setting their category by hand, so rules still apply to them; renaming onto
  an existing subcategory merges them, and Reset goes back to Plaid's name.
  They show up in the Rules and ledger subcategory pickers too.
- Plaid's subcategories drop the category name they repeat: "Food and Drink
  Restaurant" is "Restaurant", and "Medical Other Medical" is "Other". One
  named like a subcategory of your own now shares its row in Settings.

## 0.6.0 — 2026-09-25

- Flights under Benefits is part of Pro. In Normal it leaves the sidebar, and
  `/benefits/flights` says where the switch is rather than showing the
  comparison.
- Venmo and Zelle move under Transactions in the sidebar, beside the ledger,
  at `/transactions/venmo` and `/transactions/zelle`. Both are the ledger
  narrowed to one kind of payment, so they sit with it rather than as two more
  top-level pages. The old `/venmo` and `/zelle` addresses redirect.
- A card's "Linked" badge is capped in width, with the full account name on
  hover. The name is whatever the bank calls the account, and a long one —
  "American Express Gold Card" — pushed the card's arrows and Remove onto a
  row of their own.
- Cards start collapsed, opening on the chevron in their header. A card opened
  out is four sections tall, so a wallet's worth of them buried everything
  below the first; collapsed, each is one row and the whole list fits a screen.
  Which cards you left open is remembered, like the rest of your settings.
- Benefits splits into Cards, Best card and Flights, nested in the sidebar the
  way Settings is. It was one page holding every card's credits, rates and
  earnings plus two more tools, so anything below the first card was a long
  scroll away. `/benefits` lands on Cards.
- Card images get the card's rounded corners, cut into the image itself —
  18px on a 543-wide card, scaling with it — since the app squares off every
  border-radius in CSS. Images saved before this keep square corners until
  they are added again.
- The crop comes from the screenshot's size. A given phone puts the card in the
  same place every time, so the app matches the screen and stamps out its known
  rectangle — 543 x 342 at 30, 192 for an iPhone of this shape, held as
  fractions so one entry covers the full-resolution file too. A picture no
  preset covers falls back to reading its edges.
- The crop's sides land on the card rather than on the glow around it, and its
  bottom edge is worked out from the card's proportions rather than measured.
  The top and sides are where a card meets the backdrop cleanly; the bottom is
  where it sits over its own drop shadow, and measuring it either
  stopped short or ran down into the shadow. A bank card has a fixed shape, so
  the reliable width gives the height exactly.
- Saving is a button rather than a quiet link, with the preview marked "not
  saved yet" — it was too easy to judge a crop and never store it.
- Cards can carry their own image. Point it at a Wallet screenshot and it
  finds the card in the frame and crops to it — the status bar and any caption
  are left out — then shows what it decided before anything is saved. Images
  live in `data/card-art`, beside the rest of what the app writes, and a card
  can drop back to its placeholder at any time.
- Each card on Benefits shows its face on the left. No image is stored for a
  card yet, so every card gets a placeholder: a deterministic colour pair, cut
  to the proportions of a real card and carrying its issuer and last four, so
  two cards from the same issuer are still told apart at a glance.
- `npm test` runs the tests before the linter instead of after it. Linting
  first meant one unused variable stopped the suite before it checked anything
  that matters, so a session with work in progress lost every real signal over
  a cosmetic warning. The linter is still strict and still fails the run — it
  just no longer decides whether the tests get to speak.

## 0.5.5 — 2026-09-24

Developed as a series of changes and published together, so 0.5.0 through
0.5.4 were never releases of their own.

- The income and tax organizer is part of Pro. Normal leaves it out of the
  sidebar, and `/income` says where the switch is rather than redirecting.
  Nothing you entered is touched — turning Pro back on shows it unchanged.
- The mode switch now reaches the sidebar immediately. Every reader of the
  mode shared one stored value but kept its own copy of it, which only showed
  as a bug once something mounted for the whole session rather than per page.
- Light, Dark and System under Settings > Mode. The choice follows you between
  browsers like every other setting, and is applied before the first paint, so
  there is no flash of the wrong palette on load. System is the default and
  tracks the device.
- The spending-by-category donut fits inside its card again. Its radius was a
  fixed 88px against a box that is 169px across, so it overhung the edges.
- Hovering any band in Cash flow over time names it — month, category, and the
  subcategory when there is one — with its amount. The thin bands are the ones
  that needed it, since there is no room to label them, so every band also
  carries a hit area tall enough to point at. Only in the one- and two-month
  views: wider than that, a month is a few pixels across and its bands are too
  tightly stacked to point at the one you meant.
- The bar in the middle of Cash flow over time is no longer flat grey. It
  carries the colours it joins: what arrives, down its left edge, fading
  across to what leaves, down its right. The legend shows it as an outline
  now, since it has no colour of its own to key.
- The middle of Cash flow over time no longer looks like a bar laid over the
  diagram. It keeps its gradient but drops the rounded corners and takes the
  same opacity as the ribbons either side, so the flows read as running
  through it. Hovering that stretch still reports the month's total.
- Fixes the cash-flow bar introduced over 0.5.3–0.5.4: the outgoing side had
  gone grey again, and each colour bled halfway into its neighbour, so a tall
  income band read as if it ran well past where it ends. The bar is also wider
  than the end nodes now, so incoming colours turn into outgoing ones over a
  long enough stretch to read as a blend; the ribbons either side give back
  what it takes, leaving the diagram the same size.







## 0.4.1 — 2026-09-24

- The version is shown on the home page too, not only at the foot of the
  sidebar, so it is visible without expanding the nav.

## 0.4.0 — 2026-09-24

- Payment splits: carve one transaction into several categories, with the
  remainder derived rather than stored. Splits count toward analytics,
  rewards and category totals.
- Subcategories, added and listed under Settings > Categories, usable as
  split targets and rule targets.
- Rules show what each one matched, can set subcategories, and can take over
  transactions you had categorized by hand.
- Pro is an app-wide mode rather than an Analytics-only toggle.
- First and Last page buttons in the ledger.
- Zelle payments described the way Chase writes them are recognized, not just
  U.S. Bank's wording.
- Subscriptions charged twice a month are their own cadence instead of being
  counted as every-two-weeks, which overstated their monthly cost by ~8%.
- Tests for reward earnings, Venmo statement parsing, Zelle, subscriptions and
  the shared UI-state store; `npm test` now fails on lint problems.
- This changelog, and a version number shown in the sidebar.

## 0.3.0 — 2026-09-18

- Settings gains its own section: categories, rules, banks and debit cards
  move underneath it.
- Analytics has a Normal and a Pro detail mode.
- Categories can be renamed, merged and deleted.

## 0.2.0 — 2026-09-17

- Every transaction carries a permanent number.
- A refund or payback can be connected to the purchase it covers: it takes
  that purchase's category and nets against it instead of inflating income.
- Venmo and Zelle paybacks can be connected the same way.

## 0.1.1 — 2026-09-16

- Reconnecting a bank stores the accounts it adds instead of dropping them.
- The server is told which port to listen on.
- The documented release command is one that can actually run.

## 0.1.0 — 2026-09-12

First public release.
