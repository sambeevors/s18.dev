# CLAUDE.md

This file provides context for Claude Code when working on this project.

**Important**: This file should be updated after each significant change to the project. When adding new features, pages, commands, or patterns, update the relevant sections to keep this documentation accurate.

## Project Overview

s18.dev is Sam Beevors' personal portfolio website. It features a terminal-inspired aesthetic with a functional terminal interface that mirrors the site's navigation and content.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **State Management**: Jotai (atoms)
- **Animations**: Framer Motion
- **UI Components**: shadcn/ui
- **Images**: Cloudinary (next-cloudinary)
- **Font**: PT Mono (monospace throughout)

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Homepage
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   ├── globals.css        # Global styles & themes
│   └── not-found.tsx      # 404 page
├── components/
│   ├── global/            # Site-wide components (Nav)
│   ├── terminal/          # Terminal system
│   │   ├── Terminal.tsx   # Main terminal (desktop & mobile)
│   │   ├── TerminalInput.tsx
│   │   ├── TerminalOutput.tsx
│   │   ├── atoms.ts       # Jotai state
│   │   └── commands/      # Terminal commands
│   │       ├── index.tsx  # Command registry
│   │       ├── info.tsx   # help, about, skills, contact
│   │       ├── navigation.tsx  # ls, cd, pwd, clear
│   │       └── fun.tsx    # neofetch, cowsay, matrix, theme, etc.
│   ├── ui/                # shadcn/ui components
│   ├── Providers.tsx      # App providers & layout wrapper
│   └── EasterEggs.tsx     # Konami code, etc.
└── hooks/
    └── useTheme.ts        # Theme management
```

## Commands

```bash
npm run dev      # Start development server
npm run build    # Production build
npm run lint     # Run ESLint
```

## Key Patterns

### Terminal Parity

**Every page and feature should have a corresponding terminal command.** The terminal is not just decorative—it's a fully functional interface to the site.

| Page/Feature | Terminal Command |
|--------------|------------------|
| Homepage | `cd ~` or `cd home` |
| About page | `cd about` |
| Contact page | `cd contact` |
| About info | `about` |
| Tech stack | `skills` |
| Contact links | `contact` |
| List pages | `ls` |
| Current page | `pwd` |
| Change theme | `theme <name>` |

When adding new pages or features:
1. Add the page to `src/app/`
2. Add navigation in `Nav.tsx`
3. Add to `pages` and `pageAliases` in `commands/navigation.tsx`
4. Consider adding a dedicated info command in `commands/info.tsx`

### Theming

The site supports multiple color themes, controlled via CSS variables in `globals.css`:

- **default**: White text, yellow accents on black
- **crt**: Green phosphor with scanlines effect
- **amber**: Amber/orange monochrome
- **pink**: Pink with light blue accents

Theme-aware colors:
- `text-foreground` - Main text color
- `text-muted-foreground` - Secondary text
- `text-code-yellow` - Accent color (adapts per theme)
- `border-foreground` - Border color
- `bg-background` - Background color

The `.themed-logo` class applies theme-appropriate filters to the logo.

### Layout

- **Desktop (XL+)**: Split-screen with content on left, terminal always visible on right (480px)
- **Below XL**: Full-width content with floating terminal button, terminal opens as drawer

The terminal shows the logo as a watermark until the user types their first command.

### Styling Conventions

- All text is lowercase for headings (terminal aesthetic)
- Use monospace font throughout (`font-mono`)
- Terminal-style prefixes: `$`, `>`, `~/`
- Borders use `border-foreground` for theme compatibility
- Left-align content on all pages (no centered layouts)
- Use `max-w-*` on grids to prevent stretching on ultrawide screens

### Animation

Use Framer Motion for page entrance animations:
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
```

## Content

### About Page Data

The about page contains real career data:
- Stats: years experience, users served, acquisitions
- Tech stack: frontend, styling, backend, previously used
- Career timeline: git log format with year and role
- Featured work: external project links

### Terminal Commands

Commands are defined in `src/components/terminal/commands/` and registered in `index.tsx`. Each command has:
- `name`: Command identifier
- `description`: Help text
- `execute`: Function returning ReactNode output

Commands receive `args` (string array) and `context` (for navigation, theme changes, etc.).

## Don'ts

- Don't center-align page content (keep left-aligned for consistency)
- Don't use hardcoded colors—use theme variables
- Don't add pages without corresponding terminal navigation
- Don't use `border-white` or `bg-black`—use `border-foreground` and `bg-background`
- Don't forget mobile: terminal is a drawer below XL breakpoint
