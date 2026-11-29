# Animated i-Ready Visual Labs

The lab first shows an original, step-by-step model alongside the selected activity. The core concepts are taken from the lesson/session sequence and reviewed Worktext mappings in this project. These illustrations use fresh numbers where useful; they are not official pages, replacements for the official books, or workbook answer keys.

- Lessons 1–14 and 17–33 use the shared SVG player with lesson/session-specific examples: rounding, place-value exchanges, multiplication and division models, graphs, fractions, measurement, time, geometry, and more.
- Lesson 15 keeps the page-mapped tile examples, comparison, unknown side, subtraction, practice and rectangle builder. Its original steps now have optional playback.
- Lesson 16 keeps its dedicated activity and page mappings and composite-area animation.
- All 476 sidebar activities (603 activity-page combinations) lead to a lab. Moving to a new sidebar activity or page resets the animation. Student and Teacher Edition links are independent of the original example.
- The worked model is described as exact only when the portal already has an exact model; Volume 2 session fallbacks are explicitly labeled.
- Animations do not start automatically. The player supports manual steps, Play/Pause/Replay, and reduced-motion fades. The changing model has a text explanation and equation as an accessible alternative.

Checks: `node scripts/validate-iready-motion.mjs`, `node scripts/validate-iready-visual-labs.mjs`, `node scripts/validate-iready-area-lab.mjs`, `node scripts/validate-lesson16-area-motion.mjs`, `node scripts/validate-iready-edition-pairs.mjs`, and `npm run build`.

## Math Stories and Lesson 21 Fraction Lab

Math Stories is a peer tab on all 33 lessons, with one original, lesson-specific illustrated story per lesson. The characters act on the math models, such as sharing berries, placing tiles, moving clock hands, or comparing fractional parts. Lesson 21 keeps its original frog story unchanged. Story examples are not official workbook answers. Each story can be stepped through or played at its own pace, with a text explanation and reduced-motion support.

Lesson 21 has a separate hands-on Visual Lab inspired by the Lesson 15 layout. It aligns a fraction strip to a number line, lets the learner choose equal partitions and count hops, and checks predictions. Neither component changes official editions, other Visual Labs, or the chosen workbook page. Curriculum and source coverage checks: `validate-iready-stories.mjs`, `validate-iready-fraction-lab.mjs`, `validate-iready-motion.mjs`.
