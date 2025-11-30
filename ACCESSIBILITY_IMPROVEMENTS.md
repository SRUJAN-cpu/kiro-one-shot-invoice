# Accessibility Improvements & UX Polish

## Summary of Changes

### 1. ARIA Live Regions
- **Total Amount**: Added `aria-live="polite"` to the total display so screen readers announce changes when items are added/removed or values change
- **Error Messages**: Added `role="alert"` and `aria-live="assertive"` to validation error summary for immediate announcement
- **Toast Notifications**: Added `role="status"` and `aria-live="polite"` for non-intrusive notifications

### 2. Enhanced Labels
- **All Form Fields**: Every input has proper `<label>` elements with `htmlFor` attributes
- **Screen Reader Labels**: Added descriptive `sr-only` labels for item row fields (e.g., "Item 1 description (required)")
- **Required Fields**: Visual asterisk (*) indicators for required fields
- **Field Context**: Labels include context like "minimum 1" for quantity, "minimum 0" for rate
- **ARIA Labels**: Added `aria-label` attributes to icon-only buttons (Remove, Close, Print)

### 3. Keyboard Focus Management
- **Initial Focus**: Business name field receives focus on page load
- **New Item Focus**: When adding a new item, focus automatically moves to the description field of the new row
- **Modal Focus**: Preview modal focuses the Close button when opened
- **Confirm Dialog Focus**: Confirmation dialog focuses the Cancel button (safer default)
- **Focus Refs**: Used React refs to programmatically manage focus

### 4. Accessible Confirmation Dialog
- **Remove Confirmation**: Clicking remove button shows an accessible confirmation dialog
- **Dialog Attributes**: Proper `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, and `aria-describedby`
- **Keyboard Accessible**: Full keyboard navigation support
- **Safe Default**: Cancel button is focused by default
- **Disabled State**: Remove button is disabled when only one item remains (with visual feedback)

### 5. Toast Notifications
- **PDF Success**: Shows success toast when PDF is generated successfully
- **PDF Fallback**: Shows info toast when PDF generation fails and print dialog opens
- **Auto-dismiss**: Toasts automatically dismiss after 3 seconds
- **Manual Close**: Users can manually close toasts with keyboard or mouse
- **Accessible**: Proper ARIA attributes and keyboard support
- **Animated**: Smooth slide-up animation for better UX

### 6. Print-Only CSS
- **Preview Modal**: Only the invoice preview content prints, not the modal overlay
- **Hide UI Elements**: Header, main content, and all `.print:hidden` elements are hidden during print
- **Background**: White background enforced for print
- **Layout**: Fixed positioning removed for print to ensure proper layout
- **Page Margins**: 1cm margins defined with `@page` rule

### 7. Additional Improvements
- **ARIA Invalid**: Added `aria-invalid` attribute to fields with validation errors
- **ARIA Described By**: Error messages are associated with their fields using `aria-describedby`
- **ARIA Required**: Required fields marked with `aria-required="true"`
- **Role Attributes**: Proper semantic roles for dialogs, alerts, and status messages
- **Focus Visible**: Clear focus indicators on all interactive elements
- **Disabled States**: Proper disabled styling and cursor changes

## Files Changed

### New Components
- `src/components/Toast.tsx` - Accessible toast notification component
- `src/components/ConfirmDialog.tsx` - Accessible confirmation dialog

### Updated Components
- `src/components/InvoiceEditor.tsx` - Focus management, aria-live for total, error alerts
- `src/components/ItemRow.tsx` - Enhanced labels, confirmation dialog, disabled state
- `src/components/InvoicePreview.tsx` - Dialog attributes, focus management, print-only styling
- `src/App.tsx` - Toast integration, print-only body styling

### Updated Styles
- `src/index.css` - Print media queries, toast animation

## Testing Recommendations

### Screen Reader Testing
- [ ] Test with NVDA (Windows) or JAWS
- [ ] Test with VoiceOver (macOS/iOS)
- [ ] Verify all form fields are announced correctly
- [ ] Verify total updates are announced
- [ ] Verify error messages are announced
- [ ] Verify toast notifications are announced

### Keyboard Navigation Testing
- [ ] Tab through all form fields in logical order
- [ ] Verify focus moves to new item description when adding
- [ ] Verify focus moves to business name on page load
- [ ] Verify modal focus management works
- [ ] Verify all buttons are keyboard accessible
- [ ] Test Escape key to close modals (future enhancement)

### Print Testing
- [ ] Verify only invoice preview prints
- [ ] Verify no UI elements appear in print
- [ ] Verify layout is correct on paper
- [ ] Test print from preview modal
- [ ] Test print from PDF fallback

### Visual Testing
- [ ] Verify focus indicators are visible
- [ ] Verify disabled states are clear
- [ ] Verify error states are visible
- [ ] Verify toast animations work smoothly
- [ ] Verify responsive layout on mobile

## WCAG 2.1 Compliance

These improvements help achieve:
- **1.3.1 Info and Relationships (Level A)**: Proper semantic markup and ARIA
- **2.1.1 Keyboard (Level A)**: Full keyboard accessibility
- **2.4.3 Focus Order (Level A)**: Logical focus management
- **3.2.4 Consistent Identification (Level AA)**: Consistent labeling
- **3.3.1 Error Identification (Level A)**: Clear error messages
- **3.3.2 Labels or Instructions (Level A)**: All inputs labeled
- **4.1.3 Status Messages (Level AA)**: ARIA live regions for dynamic content
