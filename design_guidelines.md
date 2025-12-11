# Design Guidelines: Lean In MIT Manipal Website

## Design Approach
**Reference-Based Design** inspired by leanin.org's bold, mission-driven aesthetic. This design emphasizes empowerment, clarity, and accessibility with high-contrast elements and purposeful whitespace.

## Color Palette
- **Primary Pink/Red**: `#E61E4D` (Lean In signature color)
- **Dark Navy**: `#1A1A2E` for headings and primary text
- **Neutral Gray**: `#4A5568` for body text
- **Light Background**: `#FFFFFF` and `#F7FAFC` for section alternation
- **Accent Coral**: `#FF6B9D` for hover states and secondary CTAs

## Typography System
**Primary Font**: Inter (via Google Fonts CDN)
**Secondary Font**: Poppins for display headings

- **Hero Headings**: text-5xl md:text-6xl lg:text-7xl, font-bold, tracking-tight
- **Section Headings**: text-3xl md:text-4xl lg:text-5xl, font-bold
- **Subheadings**: text-xl md:text-2xl, font-semibold
- **Body Text**: text-base md:text-lg, leading-relaxed
- **Button Text**: text-base md:text-lg, font-semibold, uppercase tracking-wide

## Layout System
**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 (e.g., p-8, gap-12, mb-16)

**Container Strategy**:
- Page sections: `max-w-7xl mx-auto px-6 md:px-8`
- Content blocks: `max-w-4xl` for text-heavy sections
- Full-width sections with inner containers for visual impact

**Vertical Rhythm**: py-16 md:py-24 lg:py-32 for major sections

## Component Library

### Navigation
**Desktop**: Horizontal navbar with logo left, nav links center-right, "Join Us" CTA button (pink background) far right. White background with subtle shadow on scroll.
**Mobile**: Hamburger menu (top-right) expanding to full-screen overlay with large centered links.

### Hero Section (Home Page)
Left-aligned layout with 60/40 text-to-image split on desktop:
- Bold headline (text-6xl) with pink accent on key words
- 2-3 line mission statement below (text-xl, gray)
- Two CTAs: Primary pink button ("Join a Circle") + Secondary outline button ("Learn More")
- Right side: Large featured image showing diverse women collaborating (warm, professional photography)
- Background: Clean white with subtle geometric pink accent shapes (transparent, positioned top-right corner)

### Section Patterns
**What We Do Cards** (Home):
- 3-column grid (grid-cols-1 md:grid-cols-3)
- Each card: Icon (Heroicons, pink color), bold title, 2-line description
- Subtle hover lift effect (hover:shadow-lg transition)
- White background with border

**Events Grid** (Events Page):
- 2-column masonry-style grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Each event card: Full-width image, date badge (pink, top-left), title, short description, "Learn More" link
- Past events: reduced opacity, grayscale filter
- Upcoming events: full color, pink accent border

**Team Grid** (Team Page):
- Faculty advisor section first: Large card with photo (rounded), name, title, 3-4 line bio
- Board members: 4-column grid (grid-cols-2 md:grid-cols-4)
- Circular photos (aspect-square rounded-full)
- Name below photo (font-semibold)
- Position title (text-sm, pink color)
- LinkedIn icon link (subtle, appears on hover)

### Buttons
**Primary CTA**: Pink background (#E61E4D), white text, rounded-full, px-8 py-4, shadow-lg, hover:shadow-xl with slight scale
**Secondary**: Pink border (border-2), pink text, rounded-full, px-8 py-4, hover fills pink with white text
**All buttons**: Smooth transitions, no color changes in hover states

### Footer
Three-column layout (stacks on mobile):
- **Column 1**: Logo + tagline
- **Column 2**: Quick links (About, Events, Team, Contact)
- **Column 3**: Newsletter signup (email input + pink submit button), social icons (Instagram, LinkedIn, Twitter - Heroicons)
- Bottom bar: Copyright + MIT Manipal branding, subtle top border

### Forms (Contact/Join Page)
Two-column split:
- **Left (60%)**: Embedded Google Form iframe with custom height
- **Right (40%)**: Contact info card (pink background, white text): email, social links, office hours if applicable
- Mobile: Stack vertically

## Images
**Hero Image**: Professional photo of diverse women in discussion/collaboration setting, warm tones, modern environment. Position right side of hero, subtle overlay shadow.

**Team Photos**: Consistent circular crops, professional headshots with solid or blurred backgrounds. Standardized dimensions for uniformity.

**Event Images**: Action shots from past events, candid moments showing engagement. 16:9 aspect ratio for cards.

**About Page**: Optional full-width banner image showing campus or group photo (70% opacity overlay with white background for text readability).

## Page-Specific Layouts

### Home
1. Hero (full viewport height, left-aligned)
2. Mission statement section (centered, max-w-3xl)
3. "What We Do" 3-column cards
4. CTA banner (pink background, centered white text + button)

### About
1. Chapter intro (two-column: text + stats/numbers)
2. History timeline (vertical line with milestone cards)
3. Values section (icon + text, 2-column grid)

### Events/Circles
1. Page header with filter tabs (Upcoming / Past / All)
2. Event cards grid
3. CTA to join mailing list

### Team
1. Faculty advisor spotlight
2. Board members grid with role categories (Leadership / Tech / Events / Marketing)

### Contact/Join
1. Hero section with "Join the Movement" headline
2. Two-column: Form + Info
3. FAQ accordion below (common questions about joining)

## Responsive Breakpoints
- Mobile: < 768px (single column, stacked layouts)
- Tablet: 768px - 1024px (2-column grids)
- Desktop: > 1024px (full multi-column layouts)

Critical mobile optimizations: Larger touch targets (min 48px), readable font sizes (min 16px), adequate spacing between interactive elements.