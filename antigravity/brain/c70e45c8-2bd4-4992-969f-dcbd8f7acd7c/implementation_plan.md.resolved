# Android-Style Table & Alarm App Implementation Plan - Phase 5

## Goal
Implement search functionality for the Data Page and rebrand the application.

## User Review Required
> [!NOTE]
> **Rebranding**: App name changing to "爱雪专属牙科软件".
> **Search**: Adding a search bar to filter records by Name, Phone, or Address.

## Proposed Changes

### Rebranding
#### [MODIFY] index.html
-   Change `<title>` to "爱雪专属牙科软件".

#### [MODIFY] src/layouts/MainLayout.jsx
-   Change `AppBar` title to "爱雪专属牙科软件".

### Data Search
#### [MODIFY] src/pages/DataPage.jsx
-   **State**: Add `searchQuery` state.
-   **UI**: Add a `TextField` (Search Bar) above the list/table.
-   **Logic**: Filter `records` based on `searchQuery` matching `name`, `contact`, or `address`.

## Verification Plan
### Manual Verification
1.  **Rebranding**:
    -   Check browser tab title.
    -   Check top app bar title.
2.  **Search**:
    -   Enter a name in the search bar. Verify only matching records show.
    -   Enter a phone number. Verify matches.
    -   Enter an address. Verify matches.
