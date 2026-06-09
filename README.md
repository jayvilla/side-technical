# Property Listings

A responsive Next.js property listings page using SimplyRETS data, Google Maps, localStorage caching, and persisted favorites.

## Setup

Use Node 20.9.0 or newer.

```sh
yarn
yarn dev
```

Open `http://localhost:3000/listings`.

Other useful commands:

```sh
yarn test:ci
yarn build
yarn format
```

## Features Completed

- Fetches property listings from `https://api.simplyrets.com/properties` using the provided Basic Auth test credentials.
- Reads cached listings from localStorage first, renders them immediately when present, then refreshes from the API.
- Displays property photo, price, bedrooms, decimal baths, square footage, formatted address, and list date.
- Persists favorite property `mlsId` values in localStorage and restores them across refreshes.
- Renders Google Maps with price pins for listings that have coordinates.
- Filters the visible listing list when the map bounds change after pan or zoom.
- Provides a responsive desktop split view with map left and listings right.
- Provides a mobile list/map toggle with a fixed `MAP VIEW` / `LIST VIEW` button.
- Includes loading, empty, and error states.
- Adds focused tests for formatters, storage, map filtering, and `PropertyCard` rendering/interaction.

## Architecture Decisions

- The app uses the existing Next.js Pages Router structure. The assignment route is implemented at `pages/listings/index.tsx`.
- UI is split into focused components: `Header`, `PropertyListingsPage`, `PropertyCard`, and `PropertyMap`.
- Business logic lives outside components where practical:
  - `lib/formatters.ts` handles display formatting.
  - `lib/storage.ts` centralizes browser storage access.
  - `lib/simplyrets.ts` isolates API integration.
  - `lib/propertyFilters.ts` contains map bounds filtering logic.
  - `types/property.ts` defines the SimplyRETS data shape used by the app.
- Local component state is used instead of a global state library because the data flow is small and page-scoped.
- CSS Modules are used for component-level styling while preserving the boilerplate global font/reset.

## Library Choices

- `@react-google-maps/api`: already included in the boilerplate and sufficient for rendering the Google Map, listening to map idle events, reading bounds, and rendering custom price overlays.
- `next/image`: used for property photos and provided SVG heart assets to keep image rendering aligned with Next.js best practices.
- React Testing Library and Jest: already configured in the project and appropriate for behavior-focused component tests.

No additional state management or styling libraries were added.

## Testing Strategy

The test suite focuses on business logic and user-visible behavior rather than snapshots:

- Formatter tests cover price, compact map price labels, baths, square footage, dates, address title casing, unit formatting, state abbreviation, and fallbacks.
- Storage tests cover favorite persistence, invalid localStorage recovery, and immutable favorite toggling.
- Filtering tests cover map bounds checks, missing coordinates, and anti-meridian bounds behavior.
- `PropertyCard` tests cover visible listing information, accessible image/fallback rendering, favorite button state, and click behavior.

Run tests with:

```sh
yarn test:ci
```

## Assumptions

- The provided SimplyRETS test credentials are acceptable to use directly for this take-home.
- The listing dataset is small enough to fetch once and filter client-side by map bounds.
- Properties without coordinates cannot be represented on the map and are excluded once a concrete map bounds filter is active.
- Favorites only need to persist the `mlsId`, not the full listing object.
- The Figma mockup is the visual target, but intermediate responsive behavior may be inferred.

## Tradeoffs

- API calls are made directly from the client for simplicity. A production app might proxy this through an API route to avoid exposing credentials and to add server-side caching.
- Map filtering is client-side rather than API-driven. This is simpler and works well for the provided dataset, but it would not scale to very large listing inventories.
- The Google Maps key is the provided localhost-restricted key from the assignment.
- Address and display formatting are intentionally pragmatic and tailored to the fields used in the SimplyRETS response.
- The mobile map/list toggle keeps only one panel visible at a time to match the supplied mobile design state.

## Features Omitted Due To Time Constraints

- No marker/list item hover or selection synchronization.
- No server-side API route or credential management.
- No pagination, infinite scrolling, or virtualized list rendering.
- No advanced map clustering for overlapping listings.
- No retry button for failed API requests.
- No end-to-end browser tests.