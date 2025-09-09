/**
 * Resource definitions for the Park UI MCP server.
 * 
 * Resources provide static content that can be retrieved by MCP clients.
 * This includes component lists, documentation links, and other reference material.
 */

export interface Resource {
  uri: string;
  name: string;
  description: string;
  mimeType?: string;
}

export interface ResourceContent {
  content: string;
  contentType: string;
}

/**
 * Available resources that can be requested by clients
 */
export const resources: Resource[] = [
  {
    uri: "resource:get_parkui_components",
    name: "Park UI Components List",
    description: "Complete list of available Park UI components with descriptions",
    mimeType: "text/plain"
  },
  {
    uri: "resource:parkui_getting_started", 
    name: "Park UI Getting Started Guide",
    description: "Quick start guide for using Park UI components",
    mimeType: "text/markdown"
  },
  {
    uri: "resource:parkui_theming_guide",
    name: "Park UI Theming Guide", 
    description: "Guide for customizing Park UI components with themes",
    mimeType: "text/markdown"
  }
];

/**
 * Resource handlers that generate content for each resource
 */
export const resourceHandlers = {
  "resource:get_parkui_components": (): ResourceContent => ({
    content: `# Park UI Components

Park UI is a component library built with Ark UI and Panda CSS that works with React, Vue, and Solid.

## Available Components:

### Form Components
- **Accordion** - Collapsible content sections
- **Avatar** - User profile images with fallbacks
- **Button** - Interactive buttons with variants
- **Checkbox** - Boolean input controls
- **Input** - Text input fields
- **Radio Group** - Single selection from options  
- **Select** - Dropdown selection component
- **Slider** - Range input controls
- **Switch** - Toggle controls
- **Textarea** - Multi-line text input

### Navigation Components
- **Breadcrumb** - Navigation hierarchy
- **Menu** - Contextual action menus
- **Pagination** - Page navigation controls
- **Tabs** - Content organization tabs

### Display Components
- **Alert** - Status and notification messages
- **Badge** - Small status indicators
- **Card** - Content containers
- **Dialog** - Modal dialogs
- **Drawer** - Slide-out panels
- **Progress** - Loading and progress indicators
- **Skeleton** - Loading placeholders
- **Toast** - Temporary notifications
- **Tooltip** - Hover information

### Data Components
- **Combobox** - Searchable select component
- **Data List** - Structured data display
- **Table** - Tabular data presentation

## Installation

Use the Park UI CLI to add components:
\`npx @park-ui/cli components add button\`

## Frameworks Supported
- React
- Vue
- Solid

For detailed documentation, visit: https://park-ui.com
`,
    contentType: "text/plain"
  }),

  "resource:parkui_getting_started": (): ResourceContent => ({
    content: `# Getting Started with Park UI

## Installation

### 1. Install Ark UI
\`\`\`bash
npm install @ark-ui/react  # or @ark-ui/vue, @ark-ui/solid
\`\`\`

### 2. Install Panda Preset
\`\`\`bash
npm install @park-ui/panda-preset -D
\`\`\`

### 3. Configure Panda CSS
Create or update your \`panda.config.ts\`:

\`\`\`typescript
import { defineConfig } from '@pandacss/dev'
import { createPreset } from '@park-ui/panda-preset'

export default defineConfig({
  preflight: true,
  presets: [
    '@pandacss/preset-base',
    createPreset({
      accentColor: 'neutral',
      grayColor: 'neutral',
      borderRadius: 'sm',
    }),
  ],
  include: ['./src/**/*.{js,jsx,ts,tsx}'],
  outdir: 'styled-system',
})
\`\`\`

### 4. Add Components
Use the CLI to add individual components:

\`\`\`bash
# Add a single component
npx @park-ui/cli components add button

# Add multiple components
npx @park-ui/cli components add button card avatar

# Add all components
npx @park-ui/cli components add --all
\`\`\`

### 5. Use Components
\`\`\`tsx
import { Button } from '~/components/ui/button'

export default function App() {
  return <Button>Click me</Button>
}
\`\`\`

## Key Features
- **Multi-framework support**: React, Vue, Solid
- **Customizable**: Built on Panda CSS
- **Accessible**: Following ARIA guidelines
- **Type-safe**: Full TypeScript support
- **Modular**: Install only what you need

For more information, visit: https://park-ui.com/docs/overview/getting-started
`,
    contentType: "text/markdown"
  }),

  "resource:parkui_theming_guide": (): ResourceContent => ({
    content: `# Park UI Theming Guide

Park UI uses Panda CSS for styling, allowing for powerful theming capabilities.

## Theme Configuration

### Colors
Configure your color palette in \`panda.config.ts\`:

\`\`\`typescript
import { createPreset } from '@park-ui/panda-preset'

export default defineConfig({
  presets: [
    createPreset({
      accentColor: 'blue',    // Primary accent color
      grayColor: 'neutral',   // Neutral color palette
      borderRadius: 'md',     // Border radius theme
    }),
  ],
})
\`\`\`

### Available Color Options
- **Accent Colors**: blue, green, red, orange, yellow, purple, pink, teal
- **Gray Colors**: gray, neutral, zinc, stone, slate

### Border Radius Options
- **none**: 0px
- **sm**: 4px  
- **md**: 8px
- **lg**: 12px
- **xl**: 16px

## Custom Themes

### 1. Create Theme Files
Create theme files in your project:

\`\`\`
src/
  themes/
    blue.ts
    green.ts
\`\`\`

### 2. Define Theme Tokens
\`\`\`typescript
// themes/blue.ts
export const blueTheme = {
  colors: {
    accent: {
      1: '#f0f9ff',
      2: '#e0f2fe', 
      // ... more shades
    }
  }
}
\`\`\`

### 3. Apply Themes
\`\`\`tsx
import { css } from '../styled-system/css'

const App = () => (
  <div className={css({ 
    bg: 'accent.1', 
    color: 'accent.12' 
  })}>
    Themed content
  </div>
)
\`\`\`

## Component Customization

### Styling Props
Most components accept styling props:

\`\`\`tsx
<Button 
  bg="accent.9"
  color="white"
  borderRadius="lg"
  px="6"
  py="3"
>
  Custom Button  
</Button>
\`\`\`

### Recipe Variants
Components use recipes for variants:

\`\`\`typescript
// button.recipe.ts
export const buttonRecipe = cva({
  variants: {
    size: {
      sm: { px: '3', py: '2', fontSize: 'sm' },
      md: { px: '4', py: '2', fontSize: 'md' },
      lg: { px: '6', py: '3', fontSize: 'lg' },
    }
  }
})
\`\`\`

## Dark Mode

Enable dark mode in your Panda config:

\`\`\`typescript
export default defineConfig({
  conditions: {
    light: '[data-color-mode=light] &',
    dark: '[data-color-mode=dark] &',
  },
})
\`\`\`

Toggle dark mode:
\`\`\`tsx
document.documentElement.setAttribute('data-color-mode', 'dark')
\`\`\`

For more theming options, visit: https://park-ui.com/docs/theme/customize
`,
    contentType: "text/markdown"
  })
};