## Getting Started

First, install dependencies
```bash
npm install
```

run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure
/public
│   ├─ placeholder-avatar.png      # Default avatar image
│   ├─ placeholder.jpg             # Sample images for comments
│   └─ ...                         # Other static assets (images, icons, GIFs)
/pages
│   ├─ index.jsx                   # Home page
│   └─ /u/questions/[id].tsx       # Question detail page
/components
│   ├─ Navigation.jsx              # Top navigation bar
│   ├─ Sidebar.jsx                 # Main left sidebar
│   ├─ UniversesSidebar.jsx        # Universes section
│   ├─ CommentCard.jsx             # Comment card with nested replies
│   ├─ QuestionHeader.jsx          # Header for question content
│   └─ RelatedQuestions.jsx        # Related posts section
/data
│   └─ mockData.js                 # Mock data for questions, comments, universes
/styles
│   ├─ globals.css                 # Global styles and scrollbar hide
│   └─ tailwind.config.js          # Tailwind CSS configuration (colors, spacing, etc.)
/next.config.js                    # Next.js configuration (image domains, etc.)
/package.json                      # Project dependencies and scripts
/README.md                         # Project instructions and notes

## Time
- Start time: 05:00 PM
- End time: 09:00 PM

## Notes
What is completed:
1. Sidebar and Universes sections with sticky positioning.
2. Hover effects and bubble styles for universes and comments.
3. Comment cards with nested replies, likes, GIFs, and badges.
4. Sticky navigation bar and responsive design.
5. Search bar centered and styled with rounded corners.
6. Scrollbars hidden where needed for cleaner UI.

What is skipped:
1. Hamburger menu toggle to collapse sidebar fully with icons only.
2. Animation on the page.
2. Integration with real API — currently using mock data for questions, comments, and universes.

What could be improved with more time:
1. Fully functional collapsible sidebar with smooth animations.
2. Real-time updates for comments and replies using WebSockets.
3. Pagination or infinite scrolling for comments and related posts.
4. More refined hover animations and subtle shadows for better UX.
