# Acceptance Tests - One Shot Invoice

## Invoice Editor Functionality

### 1. Form Fields
- [ ] Business name field is present and editable
- [ ] Client name field is present and editable
- [ ] Invoice number field displays auto-generated ID in format `SNAP-YYYYMMDD-HHMMSS`
- [ ] Invoice number field is editable by user
- [ ] Date field defaults to current date
- [ ] Date field is editable via date picker

### 2. Item Management
- [ ] At least one item row is present on initial load
- [ ] Item row has description, quantity, and rate fields
- [ ] "Add Item" button adds a new empty row
- [ ] Remove button (X) deletes an item row
- [ ] Cannot remove the last remaining item row
- [ ] Each item row displays calculated total (quantity × rate)

### 3. Live Calculations
- [ ] Total updates automatically when quantity changes
- [ ] Total updates automatically when rate changes
- [ ] Total updates automatically when items are added
- [ ] Total updates automatically when items are removed
- [ ] Item totals display in correct currency format (₹)
- [ ] Grand total displays sum of all item totals

### 4. Validation
- [ ] Business name is required (shows error if empty)
- [ ] Client name is required (shows error if empty)
- [ ] Item description is required (shows error if empty)
- [ ] Quantity must be ≥ 1 (shows error if less)
- [ ] Rate must be ≥ 0 (shows error if negative)
- [ ] Validation errors display in red below fields
- [ ] Validation summary shows all errors at once
- [ ] Preview button validates before opening preview
- [ ] Download button validates before generating PDF

### 5. Invoice Number Generation
- [ ] Auto-generated invoice number follows format `SNAP-YYYYMMDD-HHMMSS`
- [ ] Invoice number includes current year (4 digits)
- [ ] Invoice number includes current month (2 digits, zero-padded)
- [ ] Invoice number includes current day (2 digits, zero-padded)
- [ ] Invoice number includes current hour (2 digits, zero-padded, 24-hour format)
- [ ] Invoice number includes current minute (2 digits, zero-padded)
- [ ] Invoice number includes current second (2 digits, zero-padded)
- [ ] User can manually edit the invoice number

## Preview Functionality

### 6. Preview Modal
- [ ] "Preview & Print" button opens preview modal
- [ ] Preview modal displays invoice in printable format
- [ ] Preview shows business name from form
- [ ] Preview shows client name from form
- [ ] Preview shows invoice number from form
- [ ] Preview shows formatted date (e.g., "November 30, 2025")
- [ ] Preview shows all items with descriptions
- [ ] Preview shows quantities for each item
- [ ] Preview shows rates for each item in currency format
- [ ] Preview shows calculated amounts for each item
- [ ] Preview shows grand total in prominent display
- [ ] "Close" button closes the preview modal

### 7. Print Functionality
- [ ] "Print" button in preview triggers window.print()
- [ ] Print layout hides modal controls (Close, Print buttons)
- [ ] Print layout shows only invoice content
- [ ] Print layout is properly formatted for paper
- [ ] Print margins are appropriate (1cm)

### 8. Live Preview Updates
- [ ] Preview reflects current form data when opened
- [ ] Closing and reopening preview shows latest changes
- [ ] All form changes are reflected in preview

## PDF Export Functionality

### 9. PDF Generation
- [ ] "Download PDF" button attempts to load jsPDF from CDN
- [ ] PDF loads dynamically (not bundled with app)
- [ ] PDF generation creates file with invoice number as filename
- [ ] PDF includes business name
- [ ] PDF includes client name
- [ ] PDF includes invoice number
- [ ] PDF includes formatted date
- [ ] PDF includes table with all items
- [ ] PDF includes item descriptions
- [ ] PDF includes quantities
- [ ] PDF includes rates
- [ ] PDF includes calculated amounts
- [ ] PDF includes grand total
- [ ] PDF uses proper formatting and layout

### 10. PDF Fallback
- [ ] If jsPDF fails to load, falls back to window.print()
- [ ] Fallback is triggered automatically
- [ ] User is not blocked if CDN is unavailable
- [ ] Console warning is logged when falling back

## Responsive Design

### 11. Mobile Layout (< 640px)
- [ ] Form fields stack vertically
- [ ] Item rows are readable on small screens
- [ ] Buttons stack vertically
- [ ] Preview modal is scrollable
- [ ] All interactive elements are touch-friendly (min 44px)

### 12. Tablet Layout (640px - 1024px)
- [ ] Form uses appropriate grid layout
- [ ] Item rows display in grid format
- [ ] Buttons can be side-by-side
- [ ] Preview modal is centered and sized appropriately

### 13. Desktop Layout (> 1024px)
- [ ] Form is centered with max-width
- [ ] Item rows use full grid layout
- [ ] All elements are properly spaced
- [ ] Preview modal is large and readable

## Accessibility

### 14. Keyboard Navigation
- [ ] All form fields are keyboard accessible
- [ ] Tab order is logical
- [ ] Remove buttons are keyboard accessible
- [ ] Add Item button is keyboard accessible
- [ ] Preview button is keyboard accessible
- [ ] Download button is keyboard accessible
- [ ] Modal Close button is keyboard accessible

### 15. Screen Reader Support
- [ ] All form fields have proper labels
- [ ] Required fields are marked with asterisk
- [ ] Error messages are associated with fields (aria-describedby)
- [ ] Invalid fields have aria-invalid attribute
- [ ] Remove buttons have aria-label
- [ ] Modal has proper focus management

### 16. Visual Accessibility
- [ ] Error messages are in red with sufficient contrast
- [ ] Required field indicators are visible
- [ ] Focus states are clearly visible
- [ ] Color is not the only indicator of state
- [ ] Text is readable (sufficient size and contrast)

## State Management

### 17. Hook Functionality
- [ ] useInvoice hook manages all form state
- [ ] State updates trigger re-renders
- [ ] Calculations are memoized for performance
- [ ] Validation runs on demand, not on every keystroke
- [ ] Invoice data is properly typed with TypeScript

### 18. Data Flow
- [ ] Components receive state via props
- [ ] Components call callbacks to update state
- [ ] No prop drilling beyond one level
- [ ] State is single source of truth
- [ ] Preview always shows current state

## Edge Cases

### 19. Empty States
- [ ] Empty description shows placeholder
- [ ] Zero quantity defaults to 1
- [ ] Zero rate is allowed
- [ ] Empty business name shows validation error
- [ ] Empty client name shows validation error

### 20. Large Numbers
- [ ] Large quantities are handled correctly
- [ ] Large rates are handled correctly
- [ ] Large totals display properly
- [ ] Currency formatting works with large numbers

### 21. Decimal Values
- [ ] Decimal quantities are supported
- [ ] Decimal rates are supported (2 decimal places)
- [ ] Totals are calculated with proper precision
- [ ] Currency displays 2 decimal places

### 22. Multiple Items
- [ ] Can add 10+ items
- [ ] Can remove items from middle of list
- [ ] Item IDs remain unique
- [ ] Calculations remain accurate with many items
