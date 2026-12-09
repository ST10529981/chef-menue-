# Christoffel's Menu Manager (PoE Part 3)

A React Native (Expo) app for a private chef to manage, search and review his menu. Works on iOS and Android.

## Run it
```bash
npm install
npx expo install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context @react-native-async-storage/async-storage
npx expo start
```

## Project structure
```
App.js                      navigation setup
src/context/MenuContext.js  single shared menu list (add / update / delete) + saving
src/screens/                HomeScreen, ManageMenuScreen, FilterMenuScreen
src/components/             AppButton, FormField, CourseChips, MenuItemCard, StatCard, EmptyState, FeedbackBanner
src/utils/                  menuUtils.js (averages, filtering), validation.js
src/constants/theme.js      colours, spacing, course list
```

## Change log (since Part 2)

### New features
- **Edit a menu item** – tap Edit on a dish in Manage Menu. The form fills with its details and the button changes to "Save changes". Cancel edit is available.
- **Delete a menu item** – tap Delete, confirm in a dialog. Removed from every screen immediately.
- **Search by name** – search box on the Filter screen (not case-sensitive, partial matches).
- **Filter by course** – All / Starter / Main Course / Dessert chips. Search and course filter work together.
- **Clear search and filter** – ✕ button in the search box, a "Clear search and filter" link, and a "Show all menu items" button on the empty result.
- **Menu statistics (Home)** – total items, average price of all items, and for each course the item count and average price.
- **Saved menu** – the menu is stored on the device (AsyncStorage) so it is remembered after closing the app.

### Refactoring
- Replaced separate copies of the menu with one shared `MenuContext` (`useReducer`) used by every screen.
- Extracted reusable components: `MenuItemCard`, `CourseChips`, `FormField`, `AppButton`, `StatCard`, `EmptyState`, `FeedbackBanner`.
- Moved repeated logic into reusable functions: `calculateAverage`, `getCourseStats`, `filterMenuItems`, `formatPrice`, `validateMenuForm`, `parsePrice`.
- Moved colours, spacing and the course list to `constants/theme.js` (one place to change the look).
- Renamed variables and functions to say what they do (e.g. `handleSave`, `handleDelete`, `filterMenuItems`).
- Split code into `screens`, `components`, `context`, `utils`, `constants` folders.
- Prices are now stored as numbers (not text) so averages are always correct.

### UI and user experience
- Consistent navy / green header colours and card style on all screens.
- Validation with a message under each field: name (required, 2+ characters, no duplicates), description (max 150 characters), course (must be chosen), price (required, numeric, more than 0).
- Success banner after add, update and delete; error banner when validation fails.
- Delete confirmation dialog to prevent accidents.
- Empty-state messages for an empty menu and for no search results.
- Numeric keyboard for price; keyboard no longer covers inputs (KeyboardAvoidingView).
- Item being edited is highlighted in the list.
- Accessibility labels on Edit, Delete and Clear buttons.
