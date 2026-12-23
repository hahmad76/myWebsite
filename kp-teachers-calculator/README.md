# KP Teachers Recruitment Aggregate Marks Calculator 2026

Standalone development preview for Schools Solutions Hub Pakistan (SSHPK). This folder is isolated from the live homepage and is intended for independent testing before integration.

## Files
- `index.html` — candidate-facing interface
- `styles.css` — responsive layout
- `app.js` — cadre tables and calculations

## Current policy transcription
The cadre allocations and special provisions were transcribed from the recruitment-policy infographic files supplied in the project conversation. The complete original government notification has not yet been checked. Therefore this is a development preview, not yet approved for public use.

## Important QA items before release
1. Verify every row, equivalence, subject restriction and special professional-degree provision against the complete notification.
2. Resolve how the 4-year BS 35-mark calculation (20 BA/BSc + 15 MA/MSc) interacts with the cadre table, without double-counting.
3. Verify the exact marks calculation for CGPA and other grading systems.
4. Confirm whether special education-degree awards replace or supplement listed qualification rows.
5. Test each cadre, excluded qualification, boundary value, invalid input and empty ETEA state.
6. Confirm that the official 40% ETEA threshold is correctly represented in the final notification.

## Local preview
Open `index.html` in a modern browser. No build tools or server are required for this standalone preview.

Do not merge into the production homepage until policy verification and candidate testing are complete.
