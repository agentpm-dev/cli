# M14C: short operator accessibility check

Use the updated local site at **http://localhost:3000**. This is an operator test,
not an automated pass or a WCAG certification. Record your macOS/Safari versions,
which steps you tried and any confusing announcements. An approximate description
of what you heard is enough. No need to create an account or submit feedback.

## Before starting

Safari's normal Tab order depends on its settings. Under **Safari → Settings →
Advanced**, enable **Press Tab to highlight each item on a webpage** for the
full-keyboard check. Option-Tab is the alternative shortcut. The owner reported
that this setting made the Build one → `agentpm init` sequence behave like Chrome
in a quick check (2026-12-07); that is not yet the complete manual acceptance.
[Apple's Safari keyboard guide](https://support.apple.com/guide/safari/keyboard-shortcuts-and-gestures-cpsh003/mac).

Use a Safari private window for the signed-out form step, so this does not change
your existing account session. Keep audio on. You can still look at the screen;
this is a smoke check, not an exercise in using the site without sight.

## Turn VoiceOver on, navigate, and turn it off

- **Command-F5** toggles VoiceOver. Depending on your keyboard, hold **Fn** too.
  You can also use **System Settings → Accessibility → VoiceOver**. If a welcome
  dialog appears, choose **Use VoiceOver**.
- Below, **VO** means hold **Control + Option** together.
- On a PC keyboard connected to the Mac, use **Ctrl + Alt** for VO. Keep both
  held while pressing the command key; do not release them before Right Arrow
  or Space. The Windows key corresponds to Command, not Option.
- **VO + Right/Left Arrow** moves to the next/previous item. **VO + Space** activates it.
- Ordinary **Tab / Shift-Tab** moves keyboard focus. Use **Enter** on a link or
  **Space** on a checkbox/button. If VoiceOver says a group requires interaction,
  **VO + Shift + Down Arrow** enters it; **VO + Shift + Up Arrow** leaves it.
- **Command-F5** turns VoiceOver off again at any time.

[Apple's getting-started guide](https://support.apple.com/guide/voiceover/get-started-vo4be8816d70/mac)
and [on/off instructions](https://support.apple.com/guide/voiceover/vo2682/mac).

## Five short journeys

1. **Landing / bypass / footer.** Open `/`. Starting from the top, Tab to **Skip to
   content** and press Enter. It should move into the main page rather than make
   you traverse every header link first. Move through a few headings/links with
   VO + Right Arrow; their purpose should be understandable. Continue through
   Build one, its command and copy button, the remaining sections and the footer.
   The code area may receive its own focus so arrow keys can scroll long commands.
   When you activate a copy button, listen for copied feedback or a clear failure.
   A browser clipboard refusal is a different result from an unnamed/unusable button.
   After activating Copy with **VO + Space**, listen for its result. Feedback is
   separate from the button and remains available after the visual checkmark resets.
2. **Search / filters.** Open `/explore`. Find the search field, enter a package
   name you know and submit. The field and sort control should have useful names;
   the result heading/count should update. Toggle one artifact checkbox with Space:
   listen for its name and checked state. Clear that filter/query afterward. Record
   whether the changed results are announced, not just visible.
3. **Package / disclosure / evidence.** Open
   `/agents/e5ac9c75-3ba3-42fa-b283-03f40136f1ab/v1.0.0/overview`.
   Find the package name and tabs. Activate **Health & Security**, then open one
   evidence row with Space/Enter. Its name, state and content should be readable;
   its status must not require recognizing a color. Navigate to Readme or back to
   Overview; focus should stay usable and should not be hidden behind the header.
   In At a Glance, each item should read as a complete fact, such as
   **Direct Components: 6**, rather than separate label and number entries.
4. **Dialog / Escape / return.** From the footer, open **Feedback** using the
   keyboard. Initial focus should be on the **Feedback** heading; the next Tab
   reaches **Close Feedback**. VoiceOver should identify the dialog/title. Tab through its
   fields; background page controls should not receive page focus while it is
   modal. Press Escape without submitting. Focus should return to **Feedback**.
   Browser address-bar/chrome focus is distinct from background page controls.
5. **Signed-out account form.** In the private window, open `/signIn`. Read the
   Email and Password labels, then switch using **Create one** and **Back to sign
   in**. Names, password fields and provider buttons should make sense. No account
   creation, credentials or verification email is required for this smoke. Record
   if the externally bootstrapped form is unavailable. The separate deployed live
   auth-flow check remains Release Band 4.

## Focused follow-up, including other tabs

The owner accepted the first Feedback/copy/At a Glance fixes. Retest the later
changes with VO + Right Arrow, without repeating every earlier visual review:

- In any package header, hear one complete phrase such as **Published November
  21, 2026**, without a separate Published item or raw ISO timestamp.
- In Knowledge technical details, hear **Strategy: full_context** as one fact.
  In Memory Record Contracts, expand Standard record envelope and read a field's
  label and type together. Lifecycle and Loop Phases use the same pairing.
- In Health & Security, expand one evidence row and read Source, Observer and
  recorded times as paired facts. Links, hash copy controls and disclosures must
  remain reachable separately; structured evidence groups retain their controls.
- On your account page, open then cancel one management dialog. Its title should
  be the initial focus, with Close next. No create/revoke action is needed.

These have three-engine native AX/focus checks, not captured VoiceOver speech.
Record any remaining confusing phrase and its URL/tab.

## Quick visual/keyboard checks with VoiceOver off

- Repeat a few controls at a narrow window width (about 390px), including the
  two-row mobile header, package tabs, a disclosure and Feedback's close control.
- Zoom to 200%; check labels, commands and copy controls remain available. At
  400% zoom from a 1280px content area (about 320 CSS pixels), the whole page
  should not require horizontal panning. Long code and real data tables may have
  their own horizontal scroll areas, reachable with the keyboard.
- Turn on the macOS **Reduce motion** accessibility preference if convenient,
  reload once, and confirm decorative animations do not keep moving. Record if
  not tested; do not change unrelated preferences to complete this checklist.

## Report back

```text
macOS / Safari version:
VoiceOver journeys tried: 1 / 2 / 3 / 4 / 5
Narrow / 200% / 400% / reduced motion checks tried:
Results: worked / confusing / blocked
Problem: URL + what you pressed + what it said/did
Untested items:
```

Management-dialog and signed-in table checks also have explicit synthetic-component
browser evidence. They are not evidence of your actual signed-in VoiceOver experience.
If you additionally inspect your own account page, navigate/read/cancel only; do not
create or revoke tokens, change permissions or invoke checkout for this audit.
The shared profile-management dialog uses the same heading-first focus as Feedback:
its title is initially focused, followed by its named Close control. This applies
to namespace creation/management, signing-key revocation and token creation/revocation.

## Continuing regression responsibility

The browser accessibility audits are **operator-run checks, not hosted CI gates**.
The web workflow currently runs typecheck, lint, unit tests, build and dependency
audit. Those checks do not measure rendered contrast or establish keyboard usability.

Zack owns the release decision; the builder runs and records the browser audits
during release preparation. Before **each release band that ships web changes**,
repeat the declared route/state matrix against the candidate web/API revisions.
Also repeat the affected measurements/journeys after foreground, background,
opacity, typography, shared-control, focus, disclosure or layout changes. Broaden
to the full matrix when a shared token or primitive changes. Retain new reports,
revision/source pins, browser versions, exceptions and any manual follow-up.

Use the commands in [the evidence summary](../assets/m14c/summary.json) and the
matrix in [verification](../m14c-verification.md). The cross-tab supplement is
`node scripts/check-metadata-browser.mjs <output> http://127.0.0.1:3316`
(`M14C_ENGINE=chromium|webkit|firefox`); inspect its report and AX snapshots too.
These helpers require the local
API, selected package inventory and external browser/axe tooling described there.
Confirm the inventory still resolves to the intended content; a missing package,
unavailable account state or failed capture is unverified, not a passing check.

Review the generated JSON, not just the shell exit code: the main rendered scan
is a report generator and can exit successfully while recording violations.
Reconcile default, expanded, fixture, resize/spacing, keyboard and state reports;
unresolved applicable contrast/keyboard defects or missing required coverage block
the release unless explicitly dispositioned with owner approval. Reuse existing
manual results only where the candidate changes and their scope justify it;
automated reruns never substitute for required screen-reader or device acceptance.

A future CI integration needs self-contained route/data fixtures, portable pinned
browser tooling and a failure gate for violations/capture errors/coverage gaps.
Adding only a package command or workflow invocation would not supply that guard.
No such CI integration is claimed by M14C.
