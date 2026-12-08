# M12C — native navigation acceptance

Owner-directed sequence: run hosted CI first, then perform these checks after
the M12C build reaches production. Use the deployed M12C build, not the unchanged
production website. Record the web
revision/build ID, URL, device model, OS and actual browser version. Local browser
automation is recorded separately in [builder evidence](../m12c-verification.md).
No publication, account mutation or checkout is required.

## Original Pixel report

Source: `https://agentpackagemanager.com/`.
Scroll until Trending Tools and its first Tool, **summarize-text**, are visible.
Open `/tools/b36a9384-ed1b-4379-80ce-736f520dcd5c/v0.1.11/overview#t` by tapping
its Card. Swipe back. Expected: the same homepage reading position. The reported
failure was returning to the homepage top.

The current local homepage has the later cross-kind discovery layout, so its
actual first Tool Card is an **equivalent** journey, not this exact production
layout. Record which was exercised. If the original Card is absent after the
homepage deployment, retain that limitation and use one fixed visible Tool Card
for the repeated equivalent sequence. Do not type a destination into the address
bar and count that as a client-link reproduction.

## Repetition and evidence

On the owner's Pixel and on a real iPhone/iPad running Safari, predeclare at
least **10 identical native swipe-back/forward round trips per device**. Start
with a fresh session, then keep the same route pair, viewport and source landmark.
Do not mix cache/timing variants into the identical-cycle denominator. Record
all attempts, including failures; a later success does not erase one.

1. Start a screen recording before scrolling to the source landmark. Keep a
   recognizable Card heading at the same place in the viewport.
2. Tap the Card; a new unfragmented page should start at top. The old `#t` URL
   has no authored target on the new page and should also safely start at top.
3. Swipe back. Check the first fully returned frame and the following second,
   not just the settled position. There should be no application-induced jump.
4. Swipe forward; restore that entry's reading position. Scroll it to a different
   position before the next return to verify that later reading wins.
5. Log the cycle immediately. Use `pass`, `wrong position`, `visible jump` or
   `interrupted`; keep browser-owned gesture preview observations separate from
   the fully returned document. Record every interruption rather than retrying
   it invisibly.

Suggested result table:

| Device/browser/build | Session/cycle | Source landmark | Destination | First returned frame | Settled position | Result/video time |
| -------------------- | ------------- | --------------- | ----------- | -------------------- | ---------------- | ----------------- |
| Fill in              | fresh/1       | Fill in         | Fill in     | Fill in              | Fill in          | Fill in           |

Record attempts/failures, recording filename and SHA-256, and any unavailable
device. Zero observed application-controlled failures in the declared runs is
the acceptance threshold, not a claim that every future navigation is proven.

## Controlled variants — record separately

- Begin a native swipe-back, cancel it midway, then continue reading. Navigate
  away and return: use the latest reading position, without a canceled or older
  gesture applying a delayed restore. Record this outside the ten identical cycles.

- Repeat with a cold session and slow network; scroll the source while a new
  route is still loading. A new page still starts at top. After arrival, user
  input must cancel any pending late-anchor correction.
- Open a real explicit anchor, then scroll away, visit another page and swipe
  back. Restore the reading position, without replaying the historic anchor or
  taking focus. Try a Template's suggested commands or a Memory contract schema
  disclosure; explicit anchors must open required disclosures.
- On Agent, Tool, Skill, Knowledge, Memory, Instruction Profile, Loop and Template
  pages, select a short tab, then a long tab. Content starts below the global
  header plus sticky identity and tabs. Select the current tab again after
  scrolling: align content without adding a duplicate history entry. Native
  Back/Forward between tabs should restore each entry's reading position.
- Select another actual package version from the primary and compact sticky header:
  retain its tab/query and start at the page top (owner clarification, 2026-12-08).
  In-content links to a different tab in the same version align tab content below
  the sticky bars; explicit section links retain their target.
  Check mobile portrait, landscape/tablet and desktop layouts.
- Explore and namespace filters retain position and URL state. Direct
  Next/Previous selections show the start of the new results, while Back restores
  the previous page’s reading position. A new Explore query starts at top. Revisit the same URL through two separate entries at different
  positions and confirm those positions remain distinct.
- Open an APDS rule deep link and a documentation heading from a fresh load;
  headings remain clear of the global header. Test missing/malformed hashes.
- Reload while reading, leave/return to the browser tab, and exercise an actual
  full-document browser-cache return. Record `pageshow.persisted` through remote
  debugging when available; a scripted SPA Back is not a bfcache demonstration.
- In the existing signed-in session, inspect an account/namespace form without
  submitting changes. Navigation must not take field focus, reset values or
  change authorization behavior. Check a nested code scroller remains independent
  of window history restoration. Do not export account cookies or form contents.

## Sign-off

Keep these separate: Pixel acceptance, iOS Safari acceptance, original-versus-
equivalent route coverage, signed-in form coverage, true persisted document
coverage, owner sign-off, independent Claude review and M12C hosted CI. None is
supplied by the prior M12B review/CI result. Release Band 4 repeats the deployed
critical journey after these milestone checks.

Known automated limitation: installed WebKit 27.2 reloads a script-free anchor
page at zero, also reproduced with AgentPM custom handlers disabled. This is
recorded separately from passing application checks. Verify the actual iOS
Safari reload/gesture behavior and record its disposition; do not treat that
WebKit result as either a real-device pass or proof of a production Safari defect.
