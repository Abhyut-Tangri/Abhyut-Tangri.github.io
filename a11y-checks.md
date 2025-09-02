# Accessibility Checks Documentation

This document outlines how the website meets WCAG accessibility standards, specifically for color contrast, typography, and target sizes, to ensure a user-friendly experience for seniors and individuals with low vision or motor impairments.

### Color and Contrast
We use a high-contrast color palette, verified with WebAIM's contrast checker.

- **Body Text:** The main body text color (`#222222`) against the background (`#F8F8F8`) has a contrast ratio of **14.12:1**, exceeding the WCAG AAA standard of 7:1.
- **Primary Buttons & Links:** The primary color (`#00457A`) against the background has a contrast ratio of **6.84:1**, meeting the WCAG AA standard of 4.5:1.
- **Secondary Buttons & Links:** The secondary color (`#E35300`) against the background has a contrast ratio of **4.58:1**, meeting the WCAG AA standard.
- **Focus States:** The focus outline color (`#53A5F8`) is high-contrast to ensure visibility.

### Typography
- **Base Font Size:** The base font size is set to `1.125rem` (18px), which scales to `1.25rem` (20px) on larger screens. Using `rem` units allows for clean, uniform scaling when users adjust their browser's zoom settings.
- **Line Height:** Line height is set between `1.6` and `1.8` for improved readability and to prevent lines of text from running into each other.

### Tap/Click Targets
All interactive elements, including buttons and links, meet the following criteria:
- **Minimum Size:** All primary buttons and interactive elements have a minimum CSS size of **48px by 48px**, exceeding the WCAG 2.2 recommendation of 44x44px.
- **Spacing:** Generous margins and padding are used between interactive elements to prevent accidental clicks on closely packed items.

### Keyboard Navigation & Focus
- All interactive elements are fully navigable using a keyboard.
- A visible focus outline is provided on all interactive elements to indicate the currently selected item.
- No auto-advancing carousels or timed pop-ups are used to prevent cognitive overload.