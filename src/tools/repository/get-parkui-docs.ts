/**
 * Get Park UI documentation for various topics and concepts
 */

import { cache } from '../../utils/cache.js';
import { axios } from '../../utils/axios.js';
import { logDebug, logError } from '../../utils/logger.js';
import type { ToolResult } from '../index.js';

export interface GetDocsParams {
  topic: string;
}

/**
 * Get documentation for a specific Park UI topic
 */
export async function getDocs(params: GetDocsParams): Promise<ToolResult> {
  const { topic } = params;
  const cacheKey = `docs_${topic}`;

  try {
    // Check cache first
    const cached = cache.get<string>(cacheKey);
    if (cached) {
      logDebug(`Returning cached docs for topic: ${topic}`);
      return {
        content: [{ type: "text", text: cached }]
      };
    }

    // Generate documentation
    const documentation = await generateDocumentation(topic);
    
    // Cache the result
    cache.set(cacheKey, documentation, 30 * 60 * 1000); // 30 minutes

    return {
      content: [{ type: "text", text: documentation }]
    };

  } catch (error) {
    logError(`Error fetching docs for topic: ${topic}`, error);
    
    return {
      content: [{
        type: "text",
        text: `Error getting documentation: ${error instanceof Error ? error.message : String(error)}`
      }],
      isError: true
    };
  }
}

/**
 * Generate documentation based on topic
 */
async function generateDocumentation(topic: string): Promise<string> {
  const topicLower = topic.toLowerCase().replace(/[-_\s]/g, '-');
  
  const documentationMap: Record<string, () => string> = {
    'getting-started': getGettingStartedDocs,
    'installation': getInstallationDocs,
    'theming': getThemingDocs,
    'customization': getCustomizationDocs,
    'panda-css': getPandaCssDocs,
    'components': getComponentsDocs,
    'accessibility': getAccessibilityDocs,
    'performance': getPerformanceDocs,
    'best-practices': getBestPracticesDocs,
    'troubleshooting': getTroubleshootingDocs,
    'migration': getMigrationDocs,
    'api-reference': getApiReferenceDocs,
    'examples': getExamplesDocs,
    'typescript': getTypeScriptDocs,
    'frameworks': getFrameworksDocs,
    'styling': getStylingDocs,
    'dark-mode': getDarkModeDocs,
    'responsive': getResponsiveDocs,
    'forms': getFormsDocs,
    'layout': getLayoutDocs
  };

  const docGenerator = documentationMap[topicLower];
  if (docGenerator) {
    return docGenerator();
  }

  // If no specific documentation found, return a general help message
  return generateFallbackDocs(topic);
}

/**
 * Getting started documentation
 */
function getGettingStartedDocs(): string {
  return `# Getting Started with Park UI

Park UI is a comprehensive component library built on Ark UI and Panda CSS, supporting React, Vue, and Solid frameworks.

## What is Park UI?

Park UI provides:
- **50+ Components**: From basic buttons to complex data tables
- **Multi-framework Support**: React, Vue, and Solid
- **Customizable Design**: Built on Panda CSS design tokens
- **Accessibility First**: ARIA compliant components
- **TypeScript Ready**: Full type safety out of the box

## Quick Start

### 1. Choose Your Framework

Park UI supports three modern frameworks:
- **React**: \`@ark-ui/react\`
- **Vue**: \`@ark-ui/vue\` (Vue 3 with Composition API)
- **Solid**: \`@ark-ui/solid\`

### 2. Install Dependencies

\`\`\`bash
# For React
npm install @ark-ui/react @park-ui/panda-preset

# For Vue  
npm install @ark-ui/vue @park-ui/panda-preset

# For Solid
npm install @ark-ui/solid @park-ui/panda-preset
\`\`\`

### 3. Configure Panda CSS

Create \`panda.config.ts\`:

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
  include: ['./src/**/*.{js,jsx,ts,tsx,vue}'],
  outdir: 'styled-system',
})
\`\`\`

### 4. Add Components

Use the CLI to add components:

\`\`\`bash
# Single component
npx @park-ui/cli components add button

# Multiple components
npx @park-ui/cli components add button card input avatar

# All components
npx @park-ui/cli components add --all
\`\`\`

### 5. Start Building

\`\`\`tsx
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader } from '~/components/ui/card'

export default function App() {
  return (
    <Card className="max-w-md">
      <CardHeader>
        <h1>Welcome to Park UI</h1>
      </CardHeader>
      <CardContent>
        <Button>Get Started</Button>
      </CardContent>
    </Card>
  )
}
\`\`\`

## Key Concepts

### Components Structure
- Components are modular and composable
- Each component has multiple parts (e.g., Card, CardHeader, CardContent)
- Full TypeScript support with proper typing

### Styling System
- Built on Panda CSS for atomic styling
- Design token-based system
- Responsive utilities included
- Dark mode support built-in

### Framework Agnostic
- Same API across React, Vue, and Solid
- Framework-specific optimizations
- Consistent behavior and styling

## Next Steps

1. **Explore Components**: Browse the [component gallery](https://park-ui.com/docs/components)
2. **Learn Theming**: Customize with [theming guide](https://park-ui.com/docs/theme/customize)
3. **See Examples**: Check out [example patterns](https://park-ui.com/docs/examples)
4. **Join Community**: Get help on [GitHub Discussions](https://github.com/cschroeter/park-ui/discussions)

## Resources

- [Official Documentation](https://park-ui.com)
- [GitHub Repository](https://github.com/cschroeter/park-ui)
- [Ark UI Docs](https://ark-ui.com)
- [Panda CSS Docs](https://panda-css.com)

Happy building with Park UI! 🎉
`;
}

/**
 * Installation documentation
 */
function getInstallationDocs(): string {
  return `# Installation Guide

This guide covers installing Park UI for different frameworks and build tools.

## Framework Installation

### React

\`\`\`bash
npm install @ark-ui/react @park-ui/panda-preset @pandacss/dev -D
\`\`\`

**Compatible with:**
- React 18+
- Next.js 13+
- Vite
- Create React App

### Vue

\`\`\`bash
npm install @ark-ui/vue @park-ui/panda-preset @pandacss/dev -D
\`\`\`

**Compatible with:**
- Vue 3+
- Nuxt 3+
- Vite
- Vue CLI

### Solid

\`\`\`bash
npm install @ark-ui/solid @park-ui/panda-preset @pandacss/dev -D
\`\`\`

**Compatible with:**
- SolidJS 1.6+
- SolidStart
- Vite

## Configuration

### 1. Panda CSS Setup

Create \`panda.config.ts\` in your project root:

\`\`\`typescript
import { defineConfig } from '@pandacss/dev'
import { createPreset } from '@park-ui/panda-preset'

export default defineConfig({
  // Enable CSS reset
  preflight: true,
  
  // Include Park UI preset
  presets: [
    '@pandacss/preset-base',
    createPreset({
      accentColor: 'neutral', // blue, green, red, etc.
      grayColor: 'neutral',   // gray, slate, zinc, etc.
      borderRadius: 'sm',     // none, sm, md, lg, xl
    }),
  ],
  
  // Scan these files for class usage
  include: ['./src/**/*.{js,jsx,ts,tsx,vue}'],
  
  // Output directory for generated files
  outdir: 'styled-system',
  
  // Framework-specific settings
  jsxFramework: 'react', // or 'vue' or 'solid'
})
\`\`\`

### 2. TypeScript Configuration

Add path mapping to \`tsconfig.json\`:

\`\`\`json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "~/components/*": ["./src/components/*"],
      "~/styled-system/*": ["./styled-system/*"]
    }
  }
}
\`\`\`

### 3. CSS Setup

Import base styles in your main CSS file:

\`\`\`css
/* src/index.css */
@layer reset, base, tokens, recipes, utilities;
\`\`\`

Import in your app entry point:

\`\`\`tsx
// src/main.tsx (React/Solid) or src/main.ts (Vue)
import './index.css'
\`\`\`

## Build Tool Configuration

### Vite

\`\`\`typescript
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // or vue/solid

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './src'),
    },
  },
})
\`\`\`

### Next.js

\`\`\`javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
}

module.exports = nextConfig
\`\`\`

### Nuxt 3

\`\`\`typescript
// nuxt.config.ts
export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],
  alias: {
    '~': path.resolve(__dirname, './'),
  },
})
\`\`\`

## Component Installation

### Using CLI (Recommended)

\`\`\`bash
# Install single component
npx @park-ui/cli components add button

# Install multiple components
npx @park-ui/cli components add button input card avatar

# Install all components
npx @park-ui/cli components add --all

# List available components
npx @park-ui/cli components list
\`\`\`

### Manual Installation

If you prefer manual setup, you can copy component code from the documentation and place it in your \`~/components/ui/\` directory.

## Generate CSS

After configuration, generate the styled system:

\`\`\`bash
npx panda codegen
\`\`\`

This creates the \`styled-system/\` directory with all CSS utilities.

## Verification

Create a test component to verify installation:

\`\`\`tsx
import { Button } from '~/components/ui/button'

export default function Test() {
  return (
    <div>
      <Button>Park UI is working!</Button>
    </div>
  )
}
\`\`\`

## Troubleshooting

### Common Issues

1. **Components not found**: Run \`npx panda codegen\` after changes
2. **Styles not applied**: Check CSS import in main file
3. **TypeScript errors**: Verify path mapping in tsconfig.json

### Build Errors

- Ensure all peer dependencies are installed
- Check framework-specific plugin configuration
- Verify include paths in panda.config.ts

### CLI Issues

- Update to latest version: \`npm update @park-ui/cli\`
- Clear cache: \`npx @park-ui/cli cache clear\`
- Check permissions for file creation

## Next Steps

- [Component Documentation](https://park-ui.com/docs/components)
- [Theming Guide](https://park-ui.com/docs/theme/customize)
- [Example Patterns](https://park-ui.com/docs/examples)
`;
}

/**
 * Theming documentation
 */
function getThemingDocs(): string {
  return `# Theming Guide

Park UI uses Panda CSS design tokens for comprehensive theming capabilities.

## Theme Configuration

### Basic Theme Setup

Configure your theme in \`panda.config.ts\`:

\`\`\`typescript
import { createPreset } from '@park-ui/panda-preset'

createPreset({
  accentColor: 'blue',    // Primary color
  grayColor: 'neutral',   // Neutral color palette  
  borderRadius: 'md',     // Border radius theme
})
\`\`\`

### Available Color Options

**Accent Colors:**
- \`blue\`, \`green\`, \`red\`, \`orange\`, \`yellow\`
- \`purple\`, \`pink\`, \`teal\`, \`cyan\`, \`indigo\`

**Gray Colors:**
- \`gray\`, \`neutral\`, \`zinc\`, \`stone\`, \`slate\`

**Border Radius:**
- \`none\` (0px), \`sm\` (4px), \`md\` (8px), \`lg\` (12px), \`xl\` (16px)

## Custom Colors

### Extending Color Palette

\`\`\`typescript
export default defineConfig({
  theme: {
    extend: {
      tokens: {
        colors: {
          brand: {
            50: { value: '#f0f9ff' },
            100: { value: '#e0f2fe' },
            200: { value: '#bae6fd' },
            300: { value: '#7dd3fc' },
            400: { value: '#38bdf8' },
            500: { value: '#0ea5e9' },
            600: { value: '#0284c7' },
            700: { value: '#0369a1' },
            800: { value: '#075985' },
            900: { value: '#0c4a6e' },
          }
        }
      }
    }
  }
})
\`\`\`

### Using Custom Colors

\`\`\`tsx
<Button css={{ bg: 'brand.500', color: 'white' }}>
  Custom Branded Button
</Button>
\`\`\`

## Typography

### Font Configuration

\`\`\`typescript
tokens: {
  fonts: {
    heading: { value: 'Inter, sans-serif' },
    body: { value: 'Inter, sans-serif' },
    mono: { value: 'Fira Code, monospace' }
  },
  fontSizes: {
    xs: { value: '0.75rem' },
    sm: { value: '0.875rem' },
    md: { value: '1rem' },
    lg: { value: '1.125rem' },
    xl: { value: '1.25rem' },
    '2xl': { value: '1.5rem' },
    '3xl': { value: '1.875rem' },
  }
}
\`\`\`

### Typography Usage

\`\`\`tsx
<h1 className={css({ 
  fontFamily: 'heading',
  fontSize: '3xl', 
  fontWeight: 'bold' 
})}>
  Heading Text
</h1>
\`\`\`

## Dark Mode

### Enable Dark Mode

\`\`\`typescript
export default defineConfig({
  conditions: {
    light: '[data-color-mode=light] &',
    dark: '[data-color-mode=dark] &',
  },
})
\`\`\`

### Dark Mode Implementation

\`\`\`tsx
import { useState, useEffect } from 'react'

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false)
  
  useEffect(() => {
    document.documentElement.setAttribute(
      'data-color-mode',
      darkMode ? 'dark' : 'light'
    )
  }, [darkMode])
  
  return (
    <Button onClick={() => setDarkMode(!darkMode)}>
      {darkMode ? 'Light' : 'Dark'} Mode
    </Button>
  )
}
\`\`\`

### Dark Mode Styling

\`\`\`tsx
<Card css={{
  bg: { base: 'white', _dark: 'gray.800' },
  color: { base: 'black', _dark: 'white' },
  borderColor: { base: 'gray.200', _dark: 'gray.700' }
}}>
  Content that adapts to theme
</Card>
\`\`\`

## Component Variants

### Creating Custom Variants

\`\`\`typescript
// button.recipe.ts
import { cva } from 'styled-system/css'

export const buttonRecipe = cva({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 'md',
    fontWeight: 'medium',
    transition: 'all 0.2s',
  },
  variants: {
    variant: {
      solid: { bg: 'blue.500', color: 'white' },
      outline: { border: '1px solid', borderColor: 'blue.500' },
      ghost: { bg: 'transparent', _hover: { bg: 'blue.50' } }
    },
    size: {
      sm: { px: 3, py: 2, fontSize: 'sm' },
      md: { px: 4, py: 2, fontSize: 'md' },
      lg: { px: 6, py: 3, fontSize: 'lg' }
    }
  },
  defaultVariants: {
    variant: 'solid',
    size: 'md'
  }
})
\`\`\`

## Responsive Design

### Breakpoint Configuration

\`\`\`typescript
theme: {
  breakpoints: {
    sm: '640px',
    md: '768px', 
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px'
  }
}
\`\`\`

### Responsive Styling

\`\`\`tsx
<div className={css({
  fontSize: { base: 'sm', md: 'md', lg: 'lg' },
  padding: { base: '4', md: '6', lg: '8' },
  display: { base: 'block', lg: 'flex' }
})}>
  Responsive content
</div>
\`\`\`

## Animation & Transitions

### Animation Tokens

\`\`\`typescript
tokens: {
  animations: {
    spin: { value: 'spin 1s linear infinite' },
    ping: { value: 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite' },
    pulse: { value: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }
  },
  durations: {
    fast: { value: '150ms' },
    normal: { value: '300ms' },
    slow: { value: '500ms' }
  }
}
\`\`\`

### Using Animations

\`\`\`tsx
<Button css={{
  transition: 'all {durations.normal}',
  _hover: { 
    transform: 'translateY(-2px)',
    boxShadow: 'lg' 
  }
}}>
  Animated Button
</Button>
\`\`\`

## Best Practices

### Theme Organization

1. **Use semantic naming**: \`primary\`, \`secondary\` vs \`blue\`, \`gray\`
2. **Consistent scales**: Use consistent spacing and sizing scales
3. **Accessibility**: Ensure sufficient contrast ratios
4. **Performance**: Use design tokens for better caching

### Component Theming

1. **Default variants**: Always provide sensible defaults
2. **Customization**: Allow easy customization via CSS prop
3. **Consistency**: Follow established patterns across components

## Theme Examples

### Brand Theme

\`\`\`typescript
const brandTheme = createPreset({
  accentColor: 'blue',
  grayColor: 'slate', 
  borderRadius: 'lg',
})
\`\`\`

### Minimal Theme  

\`\`\`typescript
const minimalTheme = createPreset({
  accentColor: 'neutral',
  grayColor: 'gray',
  borderRadius: 'none',
})
\`\`\`

### Playful Theme

\`\`\`typescript
const playfulTheme = createPreset({
  accentColor: 'pink',
  grayColor: 'neutral',
  borderRadius: 'xl',
})
\`\`\`

For more theming examples and advanced techniques, visit the [Park UI Theme Gallery](https://park-ui.com/docs/theme/gallery).
`;
}

// Additional documentation functions would continue here...
// For brevity, I'll provide a few more key ones:

function getCustomizationDocs(): string {
  return `# Customization Guide

Learn how to customize Park UI components to match your design system.

## Styling Methods

### 1. CSS Prop (Recommended)

\`\`\`tsx
<Button css={{
  bg: 'purple.500',
  color: 'white',
  borderRadius: 'xl',
  _hover: { bg: 'purple.600' }
}}>
  Custom Button
</Button>
\`\`\`

### 2. Class Names

\`\`\`tsx
<Button className="custom-button">
  Styled Button
</Button>
\`\`\`

\`\`\`css
.custom-button {
  background: linear-gradient(45deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
}
\`\`\`

### 3. Recipe Variants

\`\`\`typescript
export const buttonRecipe = cva({
  variants: {
    variant: {
      gradient: {
        bg: 'linear-gradient(45deg, blue.500, purple.500)',
        color: 'white'
      }
    }
  }
})
\`\`\`

## Component Composition

### Creating Compound Components

\`\`\`tsx
// Custom Card with preset styling
export function FeatureCard({ title, description, icon }) {
  return (
    <Card css={{ 
      p: '6', 
      borderRadius: 'lg',
      boxShadow: 'md',
      _hover: { boxShadow: 'lg' }
    }}>
      <CardHeader>
        <div className="flex items-center gap-3">
          {icon}
          <h3 className="text-lg font-semibold">{title}</h3>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">{description}</p>
      </CardContent>
    </Card>
  )
}
\`\`\`

## Advanced Customization

For detailed customization examples and patterns, see the full documentation at [park-ui.com/docs/customization](https://park-ui.com/docs/customization).
`;
}

function getPandaCssDocs(): string {
  return `# Panda CSS Integration

Park UI is built on Panda CSS, a powerful CSS-in-JS solution with zero runtime.

## Key Features

- **Zero Runtime**: Styles are extracted at build time
- **Type Safe**: Full TypeScript support for styles
- **Atomic CSS**: Generates optimized atomic classes
- **Design Tokens**: Token-based design system
- **Framework Agnostic**: Works with any JS framework

## Basic Usage

### Inline Styles

\`\`\`tsx
import { css } from '../styled-system/css'

<div className={css({ 
  bg: 'blue.500', 
  color: 'white', 
  p: 4,
  borderRadius: 'md'
})}>
  Styled with Panda CSS
</div>
\`\`\`

### Responsive Styles

\`\`\`tsx
<div className={css({
  fontSize: { base: 'sm', md: 'lg' },
  padding: { base: 2, lg: 4 }
})}>
  Responsive text
</div>
\`\`\`

### Pseudo Selectors

\`\`\`tsx
<button className={css({
  bg: 'blue.500',
  _hover: { bg: 'blue.600' },
  _active: { bg: 'blue.700' },
  _disabled: { opacity: 0.5 }
})}>
  Interactive Button
</button>
\`\`\`

## Configuration

See the [theming documentation](#theming) for complete configuration options.

## Learn More

- [Panda CSS Documentation](https://panda-css.com)
- [Design Tokens](https://panda-css.com/docs/tokens/tokens)
- [Responsive Design](https://panda-css.com/docs/concepts/responsive-design)
`;
}

function generateFallbackDocs(topic: string): string {
  return `# Documentation: ${topic}

Sorry, specific documentation for "${topic}" is not available yet.

## Available Documentation Topics

- **getting-started** - Quick start guide
- **installation** - Installation instructions
- **theming** - Theme customization
- **customization** - Component customization
- **panda-css** - Panda CSS integration
- **components** - Component documentation
- **accessibility** - Accessibility guidelines
- **performance** - Performance optimization
- **best-practices** - Development best practices
- **troubleshooting** - Common issues and solutions

## General Help

For comprehensive documentation, visit:
- [Park UI Documentation](https://park-ui.com/docs)
- [GitHub Repository](https://github.com/cschroeter/park-ui)
- [Community Discussions](https://github.com/cschroeter/park-ui/discussions)

## Search Suggestions

Try searching for related topics:
- Components: button, input, card, dialog
- Concepts: styling, theming, responsive
- Frameworks: react, vue, solid
- Setup: installation, configuration, cli

If you need help with a specific topic, please visit the [Park UI documentation](https://park-ui.com/docs) or create an issue on GitHub.
`;
}

// Placeholder functions for other documentation topics
function getComponentsDocs(): string { return "# Components Documentation\n\nFor detailed component documentation, use the get_parkui_component tool with specific component names."; }
function getAccessibilityDocs(): string { return "# Accessibility\n\nPark UI components follow ARIA guidelines and best practices for accessibility."; }
function getPerformanceDocs(): string { return "# Performance\n\nOptimization tips and best practices for Park UI applications."; }
function getBestPracticesDocs(): string { return "# Best Practices\n\nRecommended patterns and practices when using Park UI."; }
function getTroubleshootingDocs(): string { return "# Troubleshooting\n\nCommon issues and solutions for Park UI setup and usage."; }
function getMigrationDocs(): string { return "# Migration Guide\n\nGuide for migrating from other UI libraries to Park UI."; }
function getApiReferenceDocs(): string { return "# API Reference\n\nComplete API reference for all Park UI components and utilities."; }
function getExamplesDocs(): string { return "# Examples\n\nCode examples and patterns. Use the search_parkui_examples tool for specific examples."; }
function getTypeScriptDocs(): string { return "# TypeScript\n\nTypeScript support and type definitions in Park UI."; }
function getFrameworksDocs(): string { return "# Framework Support\n\nUsing Park UI with React, Vue, and Solid frameworks."; }
function getStylingDocs(): string { return "# Styling\n\nStyling components with Panda CSS and custom styles."; }
function getDarkModeDocs(): string { return "# Dark Mode\n\nImplementing dark mode with Park UI components."; }
function getResponsiveDocs(): string { return "# Responsive Design\n\nBuilding responsive layouts with Park UI."; }
function getFormsDocs(): string { return "# Forms\n\nBuilding forms with Park UI form components."; }
function getLayoutDocs(): string { return "# Layout\n\nLayout patterns and components in Park UI."; }