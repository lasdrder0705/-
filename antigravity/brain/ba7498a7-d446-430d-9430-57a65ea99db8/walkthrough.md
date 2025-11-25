# Android Permissions Fix Walkthrough

## Issue
The app was crashing or showing errors when trying to import/export contacts because it lacked the necessary Android permissions.

## Changes
### `android/app/src/main/AndroidManifest.xml`
- Added `<uses-permission android:name="android.permission.READ_CONTACTS" />`
- Added `<uses-permission android:name="android.permission.WRITE_CONTACTS" />`

## Verification Steps
1. **Rebuild App**: You must rebuild the Android app for these changes to take effect. Run `npx cap sync` and then rebuild in Android Studio.
2. **Test Import/Export**:
    - Go to Contacts page.
    - Click "Import from Phone" or "Export to Phone".
    - The app should now request permissions (if not already granted) or proceed without the "Missing permissions" error.
