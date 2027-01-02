# Portal navigation contract

- The left brand mark and name are one accessible destination for the current area (Grade 3 overview, subject overview, or tour's existing overview).
- The rightmost house icon, labeled **Sanjay Home**, leads to the overarching home, not the current area. Nested subject readers retain a separate explicit **Grade 3** subjects link where they previously used a generic Home icon.
- Do not add a second "Portal home" sidebar row. Curriculum and chapter controls are at their menu/group level. The collapsed curriculum keeps an accessible reopening rail/row; the top-left brand is never a collapse toggle.
- Keep reader routes and the existing player transport, lesson actions, theme preferences, and source-linked content intact. Tour navigation adds a distinct Home link without changing the underlying player.
- Prefer the shared opt-in navigation classes; test both home destinations and menu reopening at desktop and mobile widths before publishing.

- Grade 3’s education/book icon is the existing favicon and its root brand asset. Standalone tours also declare that favicon; existing in-tour mascots and distinctive subject icons remain intact.

The Reading, Classroom Books & Syllabus, and Homework header layouts explicitly reserve intrinsic width for the right home destination so the icon remains visible rather than being clipped or moved under the title.

- Standalone animated tutorial and tour launch links (including Scratch’s redirect entry, Math Fundamentals and links to a separate complete lesson tour) open in a new tab with `target="_blank" rel="noopener noreferrer"`. Ordinary reader routes, active tour navigation, embedded animation and scene/transport controls stay in their current view.
