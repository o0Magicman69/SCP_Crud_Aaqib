# CSS Comments - Detailed Explanations

## Global Styling

### "Global page look and background"
Sets up the foundation for the entire page. Removes default margin, ensures the page fills the viewport, applies the SCP archive background image across the full page, and uses Georgia serif font for the archival document aesthetic. The font smoothing properties ensure text renders cleanly on all browsers.

### "Root div fills the full page width so content can centre itself"
The #root element (where React renders) must take up 100% width and minimum full viewport height. This ensures that centered content containers have a full-height reference point and content is properly positioned.

---

## Navigation Bar

### "navbar"
The main navigation container uses a semi-transparent dark background (0.85 opacity) to overlay content. Flexbox with space-between would put elements left/right, but here we use flex-start to group the logo/brand on the left, with nav links pushed right via margin-left auto on the list.

### "navbar text and image"
Container for the logo and site title text. Uses flexbox to align them horizontally with a small gap between the circular image and the text.

### "SCP logo image"
The circular logo image is 40x40px with border-radius: 50% for perfect circle. object-fit: cover ensures the image fills the square without distortion. A subtle border with low opacity adds definition against the dark navbar background.

### "SCP Title found on navbar"
The "SCP Foundation" text uses a light cream color (#f0ebe0), all-caps transform, and letter spacing for an official, formal look matching the classified document aesthetic.

### "nav buttons container"
The list containing Home and Admin links. Flexbox aligns items horizontally with a small gap. Reset list-style, margin, and padding to remove browser defaults.

### "navbar items spacing"
Reset margin on individual nav items to prevent unexpected spacing variations across browsers.

### "Each nav link styled as a pill-shaped button"
Navigation links are displayed as rounded pill-shaped buttons using border-radius: 999px (pseudo-infinite). They have a subtle transparent border and very light transparent background, creating a glass-morphism effect. Padding creates the pill shape, and inline-block allows multiple buttons to sit side-by-side.

### "Brighter background when the mouse hovers over a nav button"
On hover, the background opacity increases and border becomes more visible, giving visual feedback that the button is interactive.

---

## Item Detail Page

### "Outer wrapper that centres the detail card on the page"
max-width: 860px keeps the content readable. margin: 2rem auto centers horizontally and adds top/bottom spacing. Padding on small screens prevents the card from touching screen edges.

### "Main card container for a single SCP file"
The card has rounded corners, a glass-morphism background (very dark with opacity), and a subtle border. color property sets the default text color for all text inside.

### "Full-width image at the top of the card"
The image takes up the full card width. max-height: 380px limits tall images. object-fit: cover maintains aspect ratio without distortion. display: block removes any inline spacing that could appear below the image.

### "Padding around all text content"
Generous padding inside the card body to give content breathing room. The extra bottom padding (2rem) creates space before buttons.

### "Small class badge above the title"
The SCP class label (e.g., "Safe", "Euclid") is small, uppercase, and uses letter-spacing for formal appearance. Color is a gold tone to stand out.

### "SCP item name heading"
Uses clamp() for responsive sizing: minimum 1.6rem, preferred 4vw, maximum 2.4rem. This scales the heading smoothly across all screen sizes. text-shadow adds depth against the dark background.

### "Each labelled section (Description, Containment)"
Sections have a subtle background and border to separate them visually. Rounded corners and padding create distinct content blocks within the card.

### "Section sub-heading"
Smaller, uppercase text with letter spacing to label each section (Description, Containment Procedures, etc.).

### "Section body text"
Standard paragraph styling with comfortable line-height for readability. Margin reset prevents default spacing.

### "Loading state text"
Shown while detail page data is being fetched. Centered alignment and margin-top create visual separation.

### "Short success/error text shown above detail content"
Status messages (like "Record updated!" or error text) use a warm color for visibility and are placed above the main content.

### "Action button row for Update/Delete on detail page"
Container for the action buttons (Update/Delete). Margin-top creates space between the content and action buttons.

### "Edit form layout used when updating a detail record"
Grid layout with small gaps for form inputs when in edit mode. Each input/textarea takes its own row.

### "Inputs used in detail page edit mode"
Inputs and textareas are full-width with consistent padding, border, and light background color for contrast against the dark card.

### "Larger text area for long description/containment content"
Textareas used for longer content get a minimum height and allow vertical resizing by the user.

---

## Home/Admin Pages

### "Shared content panel for Home/Admin pages"
Both home and admin pages use this container. Glass-morphism background with semi-transparency, border, and padding create a unified card-like appearance. The max-width centers wide content, and margin auto centers horizontally.

### "Main heading"
Large, bold page title with text shadow for depth against the background image.

### "Supporting text under headings"
Smaller subtitle text that provides context below the main heading.

### "Status text (loading/success messages)"
Messages like "Record added." or loading indicators use this style. Light color ensures visibility.

### "3-column card grid on desktop"
The main SCP cards are arranged in 3 columns on desktop using CSS Grid. minmax(0, 1fr) prevents column overflow. gap: 1rem creates consistent spacing between cards.

### "Tablet layout"
At max-width: 900px (landscape tablets), reduce to 2 columns for better readability and larger cards.

### "Mobile layout"
At max-width: 620px (phones), single column so cards take full width with padding.

---

## SCP Cards (Home Grid)

### "Main page Cards for scp file navigation"
(General comment) These cards represent each SCP item in the home grid. They are clickable and show edit/delete buttons.

### "SCP card container"
Flexbox column layout stacks image on top of content. Rounded corners, light background (almost white), and subtle border create a clean card appearance. Overflow: hidden ensures content stays within the rounded corners.

### "Card image"
Fixed 130px height ensures consistent card sizing in the grid. object-fit: cover maintains aspect ratio while filling the space. If images vary in resolution/aspect, this ensures the card row heights align.

### "Fallback image block when no URL is provided"
When no image URL is provided, this block displays "No Image" text. Flexbox centers the text. Background color matches the light theme.

### "Card content spacing"
Padding inside the card body (below the image) is kept small (0.75rem) to make cards compact so more cards fit in the grid.

### "Class badge text"
The SCP class label on the card (e.g., "Safe") is small and uppercase, using a muted brown color to distinguish it from other text.

### "Card title"
The SCP item name uses a readable font size. Small margins create vertical rhythm without too much space.

### "Card paragraph text"
Body text uses comfortable line-height. Margin reset prevents browser defaults.

### "Short description preview so home cards stay compact"
The description uses -webkit-line-clamp: 2 to limit to 2 lines of text. If text exceeds 2 lines, it is cut off with ellipsis (...). This keeps cards from becoming too tall on the home page, allowing users to see multiple cards without scrolling.

### "Shared button/link look for card actions"
Base style for all card action buttons (View, Edit, Delete). Inline-block with pill-shaped border-radius. Margin-top adds space above buttons. Color scheme uses dark background with light text.

### "Hover effect for action buttons"
On hover, the button background brightens, providing visual feedback.

### "Delete button"
Specific styling for delete buttons: left margin separates from adjacent buttons, red-tinted background color (danger state).

### "Delete button hover"
Delete button becomes brighter red on hover.

### "Update button"
Specific styling for edit/update buttons: left margin for spacing, green-tinted background (success state).

### "Update button hover"
Edit button becomes brighter green on hover.

### "Cancel button"
Specific styling for cancel buttons: neutral tan/brown color. Used when closing edit forms.

### "Cancel button hover"
Cancel button becomes brighter tan on hover.

### "Inline edit form layout on cards"
When editing a card inline (without leaving the card), form inputs are laid out in a grid with small gaps. This keeps the edit form compact within the card space.

### "Input styles for card edit mode"
Inputs and textareas in edit mode have light backgrounds (almost white) for contrast with the card's light background. Padding and border-radius keep them consistent with the design.

### "Larger text area for long description/containment content"
Textareas for larger content have a minimum height of 72px (slightly smaller than detail page textareas because space is limited on cards).

---

## Admin Panel

### "Admin form layout"
The add form uses a grid with consistent spacing. max-width centers the form, and margin auto ensures it stays centered even on wide screens.

### "Admin input styles"
Inputs and textareas in the admin form have consistent padding, border, and light background. The font inherits from the page so forms match the overall typography.

### "Admin textarea"
Textareas in the admin form are large (70px minimum height) to allow users to write detailed containment and description content.

### "Center-align admin panel text"
Admin panel headings and text are center-aligned for a formal, centered presentation.

### "Clean list style for admin items"
If the admin panel displays a list of records (future feature), this removes browser list styling (bullets) and resets margin/padding.

### "List items spacing"
Adds consistent bottom margin between list items for readability.

### "Action row spacing"
Buttons and actions within a list item have their own margin-top for vertical spacing.
