# boundfoxstudios.com

Fully static, prerendered, bilingual Angular site. German at `/`, English at `/en/`, both
produced by a single `ng build`, finished by `npm run postbuild` and published by GitHub Actions
to the `deployment/production` branch, which Plesk on Netcup pulls onto the Apache host.

## Brand facts that are not negotiable

`#ffeb3b`, `#ffc107` and `#ffa726` never change. The orange kicker's contrast failure is an
accepted deviation, not a bug to fix: `tools/a11y/run-axe.mjs` excludes it and the script accent
by name. The brand name is `Boundfox Studios`, one word.

## Traps that have already cost time

- Removing `"server"` from `angular.json` silently disables prerendering. The build still
  exits 0 and ships an empty client-side shell.
- Critical-CSS inlining is off in `angular.json` on purpose. Turned back on, beasties 0.5 drops
  the web-font `@font-face` rules, the header wraps in the fallback font and Lighthouse fails on
  CLS. The `optimization` object form turns every omitted key off, so dropping `scripts` or
  `minify` there silently ships unminified output.
- `ng serve` serves one locale flat at `/`. The `/en/` prefix and the language switcher can
  only be verified against a real build — `npm run preview`.
- Assets are duplicated per locale, so template asset paths must be relative. An absolute
  path makes `/en/` load the German copy.
- Tailwind v4's palette is wiped by `--color-*: initial`, so a mistyped utility produces no
  CSS and no error. That is what `eslint-plugin-better-tailwindcss` is for.
- Application code imports `./generated/github-data.json` and never anything under `tools/`.
  `process.env` has no esbuild shim and becomes a runtime `ReferenceError` in the browser.
- Apache's distro config aliases `/icons/` onto mod_autoindex's own icon directory, so a
  docroot `icons/` folder is unreachable and every file in it answers 404. That is why the app
  icons live in `public/app-icons/`. An `.htaccess` cannot undo it: the alias resolves the
  request into a different filesystem tree, where the docroot's `.htaccess` is never read.
- Link checkers built on `html5gum` (lychee, hyperlink) only ever see the `<head>` of a
  prerendered page. They stop at Angular's inline `ng-event-dispatch-contract` script,
  where `o<n.length` reads as the start of a tag, and then report every page as clean.
  That is why the nightly link check runs linkinator.

## Measurement

- Production page views go to the self-hosted Matomo at `werhettdoneigeguggd.de`, configured
  with: no cookies apart from the objection cookie `mtm_consent_removed`, no browser feature
  detection, no performance timings, no outlink tracking (outbound traffic is visible on the
  target services), only campaign query parameters, 404 titles without query or full referrer.
  Of these, the privacy policy covers only the cookies. Do Not Track and Global Privacy Control
  keep `matomo.js` from loading at all. Changing what the tracker sends is a privacy policy
  change and moves `PRIVACY_LAST_UPDATED`. Until this change the site ran no client-side
  measurement (issue #53).
- Only the production origin tracks, decided at runtime against `SITE.origin` in the
  browser-only `app.config.browser.ts`. CI, preview and production ship the identical build, so a
  build flag was rejected: it would rest on a workflow input.
- The tracker is never written during prerender. CI fails on `matomo.js`, `matomo.php` or `_paq`
  in prerendered HTML, so the privacy prose names no tracker file; the JS bundles contain them on
  purpose. `npm run axe` aborts and fails on any request that leaves the local server, which is
  what proves the inactive path.
- Once loaded, `matomo.js` replaces the `window._paq` array with its own proxy. Every command
  reads `window._paq` at call time; a stored reference silently drops all later page views and
  the opt-out.
- `forgetUserOptOut` exists but must not be used: it calls `setConsentGiven`, which re-enables
  browser feature detection and flushes the hits queued while the visitor was opted out.
  Withdrawing an objection deletes `mtm_consent_removed` instead.
- A stored objection keeps `matomo.js` from loading and is rewritten on every load: Safari caps
  cookies written by script at seven days, so an objection written once would lapse silently.
- `NavigationEnd` fires before the title strategy updates `document.title`. Page views take their
  title from the route's `seo` data.
- A future CSP needs `script-src`, `connect-src` and `img-src` for
  `https://werhettdoneigeguggd.de`.
- Rejected: ngx-matomo-client (peer range pinned to the Angular major, no cookieless or
  feature-detection options), the inline snippet (lands in every prerendered page, previews
  included), a first-party proxy (EasyPrivacy blocks by path, not host).

## Privacy policy: websites, apps and in-game ads

- The privacy policy covers boundfoxstudios.com and bugaball.com (Cloudflare in front of netcup),
  geodart.app and flugwacht.app (netcup only) in 3 a), and the apps in section 5: a) Bug-A-Ball, b)
  Geodart, c) Flugwacht, plus d) Game Center and Google Play Spiele, e) the online multiplayer over
  Steam, f) Unity Diagnostics and g) the worldwide leaderboards over Unity across the games. Section
  5 describes the store releases, not the app repos' heads: Bug-A-Ball tag `v1.4.1` (its `main`),
  Geodart 1.3.0, Flugwacht's `main`. A new recipient, SDK or consent change in any of them is a
  privacy policy change and moves `PRIVACY_LAST_UPDATED`.
- Every processing names its legal basis where it is described, and section 8 repeats all of them
  as an overview list; section 10 holds the retention criteria and the objection cookie's lifetime.
  Adding a processing means updating both. Cross references are plain numbers ("Abschnitt 7" =
  rights, "Abschnitt 4 e)" = ads), and nothing tests them, so renumber by hand.
- 3 a) says only boundfoxstudios.com measures reach. bugaball.com is a WordPress site outside this
  repo, where a plugin can add third-party scripts or cookies, so re-check its rendered page
  whenever 3 a) changes.
- Bug-A-Ball has no ad SDK, so 4 e) and section 12 name Geodart only. Do not add Bug-A-Ball back
  there.
- Geodart's in-app Matomo rests on Art. 6 Abs. 1 lit. f DSGVO (cookieless, no identifier), as 5 b)
  says. Do not add consent wording.
- The Tagesrunde fetches the day's plan from our own API `api.geodart.app` on Azure Container Apps
  in France Central, with no proxy or CDN in front, so 3 a)'s netcup hosting does not cover it. 5 b)
  names it as Art. 28 processing by the "Microsoft" defined in 5 a) and promises: no player or
  device id, app version or cookie in the request, requests only while the Tagesrunde is open and
  never at app start, nothing from Game Center or Google Play Spiele, no IP or header logging,
  nothing kept beyond the request. The Log Analytics workspace (France Central, 30 days) holds only
  console and system logs without IPs, and there is no IP rate limiting. Breaking any of this is a
  privacy policy change. The plan request rests on lit. b, the request before a leaderboard
  submission on lit. f (server time against a tampered device clock): Manu's decision of 2026-11-22.
- Geodart shows ads through Unity LevelPlay with Unity Ads and the ironSource Exchange, started only
  after the in-game consent dialog. 4 e) describes exactly this setup, so enabling another network
  in LevelPlay is a privacy policy change.
- The sentence that we "können … gemeinsam mit Unity verantwortlich sein" is hedged on purpose
  (CJEU Fashion ID, C-40/17). Never reword it into an exclusion.
- The data list in 4 e) follows Unity's disclosures for the Unity Ads and LevelPlay SDKs. The longer
  list in Unity's player FAQ (IDFV, CPU, GPU, sensor flags) describes the Unity engine, not the ad
  SDKs.
- 5 d) says the games "eventuell" use Game Center or Google Play Spiele and names no game. That is
  Manu's decision of 2026-11-06, made knowing that WP260 para 13 discourages the qualifier, and
  reaffirmed on 2026-11-22 knowing that only Geodart uses them, for achievements from 1.2.0 and
  daily leaderboards from 1.3. Since then 5 b) describes Geodart's daily leaderboards with a pointer
  to 5 d), and 5 d) gets only game-neutral additions. Do not name games in 5 d) or drop the
  qualifier without asking.
- 5 d) rests on Art. 6 Abs. 1 lit. f DSGVO and § 25 Abs. 2 Nr. 2 TDDDG although the sign-in runs at
  every start without a player action. That is arguable under the DSK's strict reading of
  "ausdrücklich gewünscht", and it is also Manu's decision. The passage promises that we store no
  player id, run no server for it and forward nothing to Unity or Matomo except the display name for
  5 g), so a game that breaks this (Geodart #194 plans a backend with identity signatures) is a
  privacy policy change. `api.geodart.app` receives nothing from the game services, which keeps the
  no-server promise true. 5 d)'s "können ... gemeinsam ... verantwortlich sein" is hedged like the
  Unity sentence, for the same reason.
- Unity and Apple are not certified under the EU-US Data Privacy Framework (Unity checked on
  2026-12-31, Apple on 2026-11-06), so 4 e), 5 a), 5 d), 5 f) and 5 g) name the Standard Contractual
  Clauses. Microsoft is certified (checked on 2026-11-22), which 5 a) and 5 b) rely on. Valve is
  certified (checked on 2026-12-25), which 5 e) relies on. Re-check the DPF list before changing
  that. 5 b) deliberately does not copy 5 a)'s PlayFab transfer wording: it names France Central
  first and DPF/SCC only for processing outside the EEA in individual cases, with the SCC as part of
  our contract with Microsoft (Manu's decision of 2026-11-22).
- 5 e) covers the Steam multiplayer of every game without naming one (Manu's decision of
  2026-12-25), so a new game needs no policy change as long as all of this holds: a player hosts and
  we run no server; the join entry in the Steam status is set only for the host and cleared when the
  session ends, and a Steam lobby is left then; no transport option overrides Steam's IP sharing
  setting; no text or voice chat and no profile pictures; no SteamIDs (except in file paths, see
  5 f)), profile names or start arguments in the log, which rules out the NetworkManager LogLevel
  Developer in release builds; guests' data is stored nowhere but in the host's savegame (SteamID,
  character name, progress). Steam achievements, statistics and leaderboards, Unity Cloud Save,
  chat, analytics, ads and any other SDK still need one, except what 5 g) covers. Online rounds may
  count for the leaderboards of 5 g) only with the player's own result: 5 e) and section 10 promise
  that nothing else from the multiplayer reaches us.
- 5 e) rests on lit. b for what fellow players see and for the connection, and on lit. f for the
  join entry and the possible sharing of the IP address: Manu's decision of 2026-12-25. Its "können
  wir gemeinsam mit Valve verantwortlich sein" is hedged like the Unity sentence, for the same
  reason.
- 5 f) covers Unity Diagnostics in every game except Geodart, without consent, on lit. f and § 25
  Abs. 2 Nr. 2 TDDDG. That is Manu's decision of 2026-12-26. Rejected: switching it off, because we
  need the data, and a crash tool such as Sentry that starts only after consent. Unity Diagnostics
  itself has no consent per player: the UnityConsent API does not cover it, and it is switched per
  build only (Unity's docs, checked on 2026-12-25).
- 5 f) holds for a new game as long as it sets no user id and no personal metadata for the reports,
  offers no consent or switch for the service, and we use the data only for stability and bug
  fixing. Its log holds no SteamIDs, profile names, player ids or names from Game Center or Google
  Play Spiele (5 d) promises that none of this reaches Unity except the display name for 5 g), which
  stays out of the log), data about other players or names the player enters: Unity exempts log
  content from its retention and from access and deletion requests. The two exceptions, both
  disclosed in 5 f), are a file path with the SteamID as a folder name and the random player id of
  the leaderboards in 5 g): Manu's decision of 2026-12-31, made knowing that Unity advises against
  personal data in logs. Every Unity game gets linked to Unity Cloud sooner or later (Manu,
  2026-12-26), so Geodart, a Flutter app, stays the only exception; a release that is not linked yet
  only sends less than 5 f) says.
- "Additional Recommended Data" (Collection Settings in the Unity dashboard) is on for every game,
  because we want as much crash context as possible: Manu's decision of 2026-12-26. Unity leaves it
  off until it is set explicitly, so switch it on when linking a new game. 5 f) discloses it on the
  same legal bases as the rest. Unity publishes no field list and says it can include data that
  Analytics needs, so 5 f) says that too and limits our use to stability and bug fixing. Do not use
  it for player analysis. The UnityConsent signal AnalyticsIntent may limit this part, not the crash
  reports; Bug-A-Ball sets it from its dialog, as 5 a) says.
- 5 f) does not cover the Usage Settings "Customer facing features and functionality", "Modeling
  contributions aggregated insights" and "Recommendations for your business" or "Additional Access"
  for Unity Ads. None of them adds crash data, and all but the recommendations make Unity an
  independent controller, so turning one on is a privacy policy change. "Technical support" fits
  5 f). Dashboard changes reach published games without a new build. The legacy Cloud Diagnostics
  stays off in every game but Bug-A-Ball. Unity deletes or exports a single player's data only by
  installation ID, so every new game shows it to the player.
- 5 g) covers the worldwide leaderboards over Unity Authentication, Leaderboards and Cloud Code in
  every game without naming one, and leaves boards over other services to 5 a), 5 b) and 5 d):
  Manu's decision of 2026-12-31. A new game needs no policy change as long as all of this holds: it
  asks before Unity's services start, names the values that become public and sends nothing without
  a yes; the name is rolled from fixed word lists or is the player's own display name from Game
  Center, Google Play Spiele or Steam, never typed; a platform name is shown in the question and
  goes out only after the yes, without platform id, picture or friends list; the registration is
  anonymous, belongs to one installation and is not linked to a platform account; the settings offer
  a switch and a deletion that also works while switched off and removes all entries, overwrites the
  name and then deletes the registration, in this order; the deletion also switches taking part off;
  while switched off only the sign-in at the start, a changed name and the deletion are sent; about
  a counted round only the player's own result, the level or mode and the game version are sent;
  entries carry no metadata; only players who take part see the boards, and the game neither shows
  nor stores the player ids of others; no results go over the push connection of Cloud Code; the
  server log covers only refused or unusual results and exceeded request limits, never the name;
  nobody is blocked automatically and no prizes depend on the boards (section 12); nothing of it
  goes to the Steam Cloud; boards are never reset with an archive, which Unity keeps indefinitely;
  the Targeting option of Authentication and an Analytics user id stay unset. Typed names, linked
  platform accounts and any other Unity service still need a policy change.
- 5 g) rests on lit. b for taking part and on lit. f for checks, log, blocks, the by-products of
  Unity's software and the sign-in at every start while taking part is switched off: Manu's decision
  of 2026-12-31. That sign-in exists because Unity delivers its Digital Services Act notices only
  with a sign-in, and it is weaker than the one in 5 d), because the player switched the function
  off. A game that does not show these notices must not sign in then. Do not write "Einwilligung" in
  5 g).
- 5 g) keeps entries as long as a game offers the boards, without an inactivity limit (Manu's
  decision of 2026-12-31). Promise a limit only when a job enforces it in every game. When a game
  ends its boards, delete entries and registrations and overwrite the names. Deletion by mail
  follows the order of the game; the name can be overwritten through Unity's Player Names API with a
  service account (docs read on 2026-12-31, not tried yet). A ticket to Unity never contains the
  player's mail address, because 3 b) promises that.
- 5 g) names no age, so it fits every store rating (Manu's decision of 2026-12-31). A game directed
  at children must not use these leaderboards: Unity excludes such games without verified parental
  consent.
- Before a game takes over a platform name, check the platform's terms. Apple's Developer Program
  License Agreement, Attachment 3, 1.3 (read on 2026-12-31), rules out hosting Game Center
  information at a third-party service and asks for express consent to a transfer. 5 g) names Game
  Center all the same: Manu's decision of 2026-12-31, made knowing this. Game Center's displayName
  can be a real name, alias is the chosen one.
- What Unity's packages send for 5 g) was read from the source of the versions in use on 2026-12-30.
  Check again when a game uses other versions of Authentication, Leaderboards, Cloud Code or Core.
  The installation id at Cloud Code is usually, not always, the one of Unity Diagnostics, so 5 f)
  and 5 g) say "in der Regel". The countries in 5 g) follow Unity's sub-processor page (read on
  2026-12-31).
- The id `leaderboard-data-deletion` in 5 g) is meant for the store forms. Never rename or remove
  it; nothing tests it.
- Geodart shows ads after consent, so its copy says "auch offline spielbar", never
  "komplett offline".

## Conventions

Code style, testing, branches, commit messages and pull requests follow the general
conventions. In short: no comments that paraphrase code, no abbreviations in identifiers,
English code and commits, German only in translatable strings. Exception: the legal prose and
`bfs-tracking-opt-out` are German without i18n on purpose and appear under `/en/` inside the
`lang="de"` wrapper.

`/robo-kitchen` and `/mini-skate` are English-only pitch pages for the Unity Fellowship, linked from
the pitch decks and from nowhere on the site. Their copy has no i18n markers and they are `noIndex`.
`tools/seo/finalize-dist.mjs` deletes the German build's copies, so `npm run preview` answers 404 at
the German URLs, and appends a temporary (302) root `.htaccess` redirect to `/en/…`, because German
versions are planned and browsers would cache a 301 for good. Matomo counts their views as 404 pages
because its 404 detection keys on `noIndex`; that is accepted. Their images were converted once from
masters that are deliberately not in the repo, so there is no generator script for them.
