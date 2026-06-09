# AI Usage

## AI Tools Used

- Cursor Chat with GPT-5.5 was used throughout the assignment for implementation support, code review, test authoring, documentation drafting, and iterative UI adjustments.

## How AI Was Used

- Reviewed `INSTRUCTIONS.md` and the existing app structure before implementation.
- Helped scaffold the project structure for components, utilities, and types.
- Implemented the SimplyRETS fetch flow, localStorage cache behavior, favorite persistence, Google Maps integration, map bounds filtering, responsive UI, and focused tests.
- Assisted with visual polish based on the provided Figma requirements and screenshots.
- Performed a targeted documentation review to add comments only where they clarify non-obvious behavior.
- Drafted this README and AI usage documentation.

## Suggestions Accepted

- Separating UI components from reusable logic in `lib/` and shared data shapes in `types/`.
- Centralizing localStorage access in `lib/storage.ts`.
- Using client-side map bounds filtering for the loaded dataset.
- Adding behavior-focused tests for formatters, storage, filtering, and `PropertyCard`.
- Using CSS Modules for scoped component styling.

## Suggestions Modified

- The initial scaffold request mentioned `app/page.tsx`, but the project uses the Pages Router. The implementation was adjusted to render the listings page from `pages/listings/index.tsx`.
- Property bedroom and bath fields were initially assumed to be top-level fields, then corrected to use `property.property.bedrooms`, `property.property.bathsFull`, and `property.property.bathsHalf`.
- Favorite persistence was adjusted to store only `mlsId` values instead of full property records to keep localStorage small and avoid duplicated listing data.
- Address formatting was refined during review to use structured fields, title case, two-letter state abbreviations, and optional unit formatting.
- Mobile layout behavior was iterated to match the provided list/map screenshots more closely.
- Map price pins were refined to use compact labels and stable centered sizing.

## Suggestions Rejected

- No global state library was added because page-local state is sufficient for this assignment.
- No additional UI framework or CSS library was added; CSS Modules were enough for the scope.
- No broad code comments were added during the documentation pass. Comments were limited to caching, persistence, map integration, and filtering edge cases.
- No server-side API proxy was added, even though it would be preferable for production credential handling, because the assignment provides test credentials and emphasizes a simple frontend implementation.

## Human Decisions Made

- Chose to preserve the existing Pages Router structure instead of introducing an App Router tree.
- Chose to keep implementation simple and avoid over-engineering around services, repositories, or global state.
- Chose the final visual spacing, mobile toggle behavior, address formatting, square footage formatting, and map pin styling through iterative review.
- Chose tests that focused business logic and user-observable behavior rather than snapshot tests.
- Reviewed and adjusted AI-generated code to match the assignment requirements, observed SimplyRETS response shape, accessibility expectations, and visual target.
