# Add Search Functionality

## Goal
Add a search bar to both the Data Report page and the Contacts page to allow users to quickly find records and contacts.

## Proposed Changes
### `src/pages/DataPage.jsx`
- **State**: Add `searchTerm` state.
- **UI**: Add a `TextField` for search input above the list/table.
- **Logic**: Update `filteredRecords` to include checking `searchTerm` against:
    - `name`
    - `address`
    - `team`
    - `project`

### `src/pages/ContactsPage.jsx`
- **State**: Add `searchTerm` state.
- **UI**: Add a `TextField` for search input above the list.
- **Logic**: Filter `contacts` based on `searchTerm` checking:
    - `name`
    - `phone`
    - `address`

## Verification
- **Data Page**:
    - Enter text in search bar.
    - Verify list filters correctly by name, address, etc.
    - Verify date filters still work in conjunction with search.
- **Contacts Page**:
    - Enter text in search bar.
    - Verify list filters correctly by name or phone.
