CLAUDE.md — Sports Hospitality MVP (Austrian Market)
Project Overview
Build a web-based MVP for a sports hospitality reservation platform targeted at the Austrian market. This is inspired by FANZO's concept but focused on reservations for premium sports viewing experiences — bars, lounges, fan zones, and hospitality suites showing live sporting events.
The project is for an academic thesis analyzing opportunities and risks of introducing this concept to Austria. The MVP must be:

Visually impressive and professional
Functional enough to demonstrate the core user flow
Exportable / embeddable in WordPress (use HTML/CSS/JS — no server-side dependencies)


Design Skill Instructions
Before writing any code, follow this design philosophy:
Aesthetic Direction

Tone: Premium, European-sports-editorial meets modern tech startup. Think refined luxury with athletic energy. NOT generic SaaS purple gradients.
Color palette: Dark navy or deep forest green as dominant, with a sharp gold or amber accent. Suggest: #0D1B2A (deep navy), #E8A020 (amber gold), #F5F0E8 (warm cream).
Typography: Use Google Fonts. Pair a strong display font (e.g., Playfair Display, DM Serif Display, or Fraunces) with a clean body font (e.g., DM Sans or Outfit). Avoid Inter, Roboto, Arial.
Motion: Subtle staggered reveals on load. Hover states on cards. Smooth transitions on filters.
Layout: Editorial asymmetry. Hero with a bold headline and a CTA. Cards for venue listings. Clean reservation flow.


Tech Stack

Pure HTML + CSS + Vanilla JS (no frameworks, no build tools)
Must be WordPress-embeddable (self-contained single HTML file, or split into HTML/CSS/JS files that can be uploaded as a theme or plugin)
All assets via CDN (Google Fonts, Font Awesome for icons)
No backend — use mock/static JSON data to simulate venue listings and bookings
Optional: LocalStorage to simulate a "booked" state


Core Features to Build
1. Landing / Home Page

Hero section: Bold headline ("Reserve Your Perfect Matchday") + subheadline + CTA button
Brief value proposition: 3 icons/benefits (Find a venue, Book instantly, Watch together)
Featured venues section (cards with image, name, sport shown, rating, distance)
How it works: 3-step visual flow

2. Venue Search & Discovery

Filter bar: Sport type (Football, Formula 1, Tennis, etc.), City (Vienna, Graz, Salzburg, Innsbruck), Date, Group size
Venue cards showing:

Venue photo (use placeholder images from https://picsum.photos)
Name, neighborhood
Upcoming matches being shown
Capacity / spots left
Price per person (if applicable)
Rating (stars)
"Reserve" CTA button



3. Venue Detail Page

Large hero image of venue
Match schedule (upcoming events)
Amenities (big screens, food & drink packages, VIP area)
Reservation form: Date, time slot, group size, name, email
Simulated "Booking Confirmed" state with confirmation card

4. Austrian Market Context (Thesis-relevant)

Include a section or page called "Why Austria?" or a small info banner showing:

Austrian sports culture highlights (football Bundesliga, ski, Formula 1 popularity)
Key cities with potential (Vienna, Graz, Salzburg)
Market opportunity framing




File Structure
/sports-hospitality-mvp/
├── index.html          # Landing + home page
├── venues.html         # Search & listing page  
├── venue-detail.html   # Single venue + reservation
├── style.css           # Global styles + design system
├── app.js              # Interactivity, filters, mock data, booking logic
└── CLAUDE.md           # This file

Mock Data
Create at least 6 venue entries in app.js as a JSON array. Example structure:
json{
  "id": 1,
  "name": "Das Goldene Tor",
  "city": "Vienna",
  "neighborhood": "Innere Stadt",
  "image": "https://picsum.photos/seed/venue1/800/500",
  "rating": 4.8,
  "sports": ["Football", "Formula 1"],
  "upcoming_match": "Austria Wien vs Rapid Wien – May 3",
  "capacity": 80,
  "spots_left": 12,
  "price_per_person": 15,
  "amenities": ["4K Screens", "Beer Package", "VIP Seating", "Food Menu"],
  "description": "Vienna's premier sports hospitality lounge in the heart of the 1st district."
}
Cities to cover: Vienna, Graz, Salzburg, Innsbruck
Sports to cover: Football (Bundesliga Austria + Champions League), Formula 1, Tennis (Roland Garros, Wimbledon), Ski, Basketball

WordPress Compatibility Notes

Wrap everything in a single root div with a unique prefix class (e.g., .shp-app) to avoid CSS conflicts with WordPress themes
Avoid using IDs that might conflict with WP (#content, #header, #footer)
The HTML files can be used inside WordPress via:

A custom page template
The WP HTML block (Gutenberg)
A plugin like "Insert Headers and Footers" for the JS/CSS




Quality Bar

Mobile-responsive (use CSS Grid + Flexbox, test at 375px and 1280px)
Smooth animations (CSS transitions, keyframes)
Accessible (semantic HTML, aria labels on interactive elements)
NO placeholder text like "Lorem ipsum" — use real Austrian venue names and realistic content
The design should look like a funded startup, not a student project


Deliverable Goal
A hiring manager, investor, or thesis jury member should look at this MVP and immediately understand:

What the product does
How the Austrian sports hospitality market could benefit
That this is a viable, scalable concept

Make it beautiful, fast, and convincing.