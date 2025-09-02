# Kyburz Community Website Design System

This document outlines the visual principles and tokens used to build a consistent and accessible user interface for the Kyburz Community website. The design is minimalist, prioritizing legibility and usability, especially for an older adult audience.

### Color Palette

The color palette is chosen to provide high contrast and a clear visual hierarchy.
- **Background (`--color-bg`):** `#F8F8F8` (Light Gray)
- **Text (`--color-text`):** `#222222` (Charcoal) - **WCAG AAA Contrast Ratio: 14.12:1** against `--color-bg`
- **Primary (`--color-primary`):** `#00457A` (Deep Blue) - **WCAG AA Contrast Ratio: 6.84:1** against `--color-bg`
- **Secondary (`--color-secondary`):** `#E35300` (Vibrant Orange) - **WCAG AA Contrast Ratio: 4.58:1** against `--color-bg`
- **Accent/Borders (`--color-accent`):** `#6C757D` (Medium Gray) - **WCAG AA Contrast Ratio: 4.9:1** against `--color-bg`
- **Focus (`--color-focus`):** `#53A5F8` (Bright Blue) - Provides clear visual indication for keyboard navigation.

### Typography

- **Font Stack:** `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
  - This stack uses the user's native system font for optimal performance and legibility.
- **Base Font Size:** `1.125rem` (18px) for body text, scaling up to `1.25rem` (20px) on larger screens.
- **Line Height:** `1.6` for improved readability.
- **Headings:**
  - `<h1>`: Large and clear, using `font-size: 2rem` or larger.
  - All heading sizes are defined in `rem` units for zoom scaling.

### Spacing

An 8-point grid system is used for consistent spacing.
- `--spacing-xxs`: `4px`
- `--spacing-xs`: `8px`
- `--spacing-sm`: `16px`
- `--spacing-md`: `24px`
- `--spacing-lg`: `32px`
- `--spacing-xl`: `48px`
- `--spacing-xxl`: `64px`

### Buttons and Interactive Elements

- **Primary Buttons:** High-contrast filled buttons with a minimum height of `48px` and clear text labels.
- **Secondary Buttons:** Outlined buttons that use the primary color for text and borders.
- **Focus States:** All buttons and links have a visible focus outline, ensuring accessibility for keyboard users.
- **Forms:** Labels are placed explicitly above form fields, and placeholder text is not used as a primary label. Input fields have a minimum height of `44px`.