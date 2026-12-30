# Harbourview Test Hotel: website for SSP knowledge-base testing

This is a made-up hotel website for testing what the Self Service Portal does when it reads a hotel website and then refreshes it. Everything on it is fictional.

The site has 48 pages:

- 7 main pages: Home, Dining, The Anchor Restaurant, Meetings & Events, Spa & Pool, Parking and Contact.
- A Rooms section: `rooms/` lists 40 short room pages, `rooms/room-01.html` to `rooms/room-40.html`.

## 1. Publish it (one-off)

1. Create a **public** GitHub repository, for example `ssp-test-hotel`. (GitHub Pages on a private repository needs a paid plan.)
2. Upload everything in this folder, including the hidden `.nojekyll` file. On the repo page, use **Add file → Upload files** and drag the files in.
3. Go to **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute or two, the site is at `https://<github-user>.github.io/ssp-test-hotel/`. Open it in a browser to check.

## 2. Add it to a test hotel in the portal

Enter the address **with the trailing slash**:

- Whole site: `https://<github-user>.github.io/ssp-test-hotel/`
- Rooms section only: `https://<github-user>.github.io/ssp-test-hotel/rooms/`

Don't enter `.../index.html`. The portal reads only the page entered and the pages *below* it, so starting from a file reads just that one page.

## 3. Things to know before testing

- **Edits take a few minutes to go live.** After you commit, GitHub publishes the change (see the repo's **Actions** tab), and its cache can keep serving the old page for up to about 10 minutes. Before pressing Refresh in the portal, open the page in a private browser window and check the change is visible. If you refresh too soon, the portal reads the old page and it will look like a bug.
- **The portal allows 3 refreshes per hotel per day** by default. Ask a super user to raise "Refreshes per day" in the platform KB settings on staging before a long session.
- **The portal reads at most 30 pages per website.** It reads level by level in link order: the home page, then the 7 pages in the menu, then the room pages from the top of the list.
- **Text repeated across pages is dropped** before the AI sees it: the menu, the footer, and paragraphs that are near-copies of each other. So when you add conflicting text, word it differently from the original (the examples below already do).
- Edit pages in GitHub: open the file, click the pencil icon, change the text **inside the `<main>` section**, and commit to `main`.

## 4. What the portal should read

**Whole site (30 pages):** Home, Dining, The Anchor Restaurant, Meetings & Events, Spa & Pool, Parking, Contact, the Rooms list, and `room-01` to `room-22`. Pages `room-23` to `room-40` are not read.

**Rooms section only (30 pages):** the Rooms list and `room-01` to `room-29`. Pages `room-30` to `room-40` are not read, and the main pages aren't either, because they're not under `rooms/`.

**Starting facts** (the answers you should see after the first read):

| Topic | Answer | Page |
|---|---|---|
| Check-in / check-out | 3:00 PM / 11:00 AM | Home |
| Late check-out | Until 1:00 PM, 25 USD | Home |
| Wi-Fi | Free, network HarbourviewGuest | Home |
| Pets | Dogs under 15 kg, 30 USD per night | Home |
| Airport shuttle | Hourly 6 AM–10 PM, 12 USD each way | Home |
| Breakfast | 6:30–10:30 AM in the Lobby Café, 22 USD adults | Dining |
| Room service | 6:00 AM–midnight, dial 7 | Dining |
| Restaurant | Lunch 12–3 PM, dinner 6–10 PM, closed Mondays | The Anchor Restaurant |
| Meeting rooms | Harbour 80, Lighthouse 30, Pier 12 | Meetings & Events |
| Pool / gym / spa | Pool 7 AM–9 PM; gym 24 h; spa 10 AM–8 PM, Tue–Sun | Spa & Pool |
| Parking | 18 USD per night, 60 spaces, max height 2.0 m | Parking |
| Front desk | +1 555 0100, 24 hours | Contact |

## 5. Test scenarios

Each scenario starts from the original site. Reset afterwards (section 6) unless the next scenario builds on it.

The "Expected" column says what each change is designed to trigger. Check how the portal actually shows it (wording, where conflicts appear) against the PRD and the Milestone 3 test cases.

| # | Scenario | What to change | Expected after Refresh |
|---|---|---|---|
| 1 | Nothing changed | Nothing | No answers change |
| 2 | Answer changes | `dining.html`: change `6:30 AM to 10:30 AM` to `7:00 AM to 11:00 AM` | The breakfast answer is updated |
| 3 | Answer disappears | `index.html`: delete the whole `<p>Pets: ...</p>` line | The pets answer is no longer backed by the website |
| 4 | Whole page removed | Delete `parking.html` (the menu link then points to a missing page) | Parking answers are no longer backed by the website. One page fails to load. `room-23` is read instead, because there's now room under the limit |
| 5 | New answer appears | `parking.html`: add `<p>There are four electric-vehicle charging points on level -1, free for hotel guests.</p>` | A new EV-charging answer |
| 6 | Conflict between two pages | `restaurant.html`: add `<p>Hotel guests can also have breakfast at The Anchor, which opens for breakfast at 7:00 AM and stops serving at 11:00 AM.</p>` (Dining still says 6:30–10:30) | The breakfast question is shown as conflicting between the two pages |
| 7 | Conflict resolved | After scenario 6, change Dining to `7:00 AM to 11:00 AM` too | The conflict goes away |
| 8 | Page limit, whole site | Add the whole-site address | 30 pages read (list in section 4) |
| 9 | Page limit, one section | Add the `rooms/` address as a second website | 30 pages read: the Rooms list and room-01 to room-29 |
| 10 | Change on a page beyond the limit | `rooms/room-35.html`: change `looking out over the harbour` to `looking out over the car park` | No change: that page isn't read |
| 11 | Change on a page within the limit | `rooms/room-05.html`: change `looking out over the harbour` to `looking out over the car park` | That room's answer is updated |
| 12 | Website and document disagree | No site change. Upload a document to the hotel saying "Check-in starts at 2:00 PM" | Check-in is shown as conflicting between the website (3:00 PM) and the document |

## 6. Resetting the site

Any of these works:

- In GitHub, open the commit that made the change and use **Revert**. Or edit the text back.
- Upload the original files from this folder again, overwriting the changed ones.
- If you have Node.js, run `node tools/build.cjs .` in a clone of the repo to regenerate every page, then commit.
