/**
 * Get example code for specific Park UI patterns and use cases
 */

import { cache } from '../../utils/cache.js';
import { logDebug } from '../../utils/logger.js';
import type { ToolResult } from '../index.js';

export interface GetExampleParams {
  exampleType: string;
  framework?: 'react' | 'vue' | 'solid';
}

/**
 * Get example code for a specific Park UI pattern
 */
export async function getExample(params: GetExampleParams): Promise<ToolResult> {
  const { exampleType, framework = 'react' } = params;
  const cacheKey = `example_${exampleType}_${framework}`;

  try {
    // Check cache first
    const cached = cache.get<string>(cacheKey);
    if (cached) {
      logDebug(`Returning cached example for ${exampleType}`);
      return {
        content: [{ type: "text", text: cached }]
      };
    }

    // Generate example
    const example = generateExample(exampleType, framework);
    
    // Cache the result
    cache.set(cacheKey, example, 30 * 60 * 1000); // 30 minutes

    return {
      content: [{ type: "text", text: example }]
    };

  } catch (error) {
    return {
      content: [{
        type: "text",
        text: `Error getting example: ${error instanceof Error ? error.message : String(error)}`
      }],
      isError: true
    };
  }
}

/**
 * Generate example code based on type and framework
 */
function generateExample(exampleType: string, framework: string): string {
  const examples: Record<string, any> = {
    'form-validation': {
      title: 'Form Validation with Park UI',
      description: 'Complete form with validation using Park UI components',
      code: getFormValidationExample(framework),
      components: ['Input', 'Button', 'Card', 'Alert'],
      concepts: ['Form validation', 'Error states', 'Submit handling']
    },
    'custom-theme': {
      title: 'Custom Theme Implementation',
      description: 'How to create and apply custom themes in Park UI',
      code: getCustomThemeExample(framework),
      components: ['All components'],
      concepts: ['Theming', 'Design tokens', 'CSS customization']
    },
    'responsive-layout': {
      title: 'Responsive Layout with Park UI',
      description: 'Building responsive layouts using Park UI components',
      code: getResponsiveLayoutExample(framework),
      components: ['Card', 'Button', 'Input', 'Avatar'],
      concepts: ['Responsive design', 'Grid layouts', 'Breakpoints']
    },
    'dark-mode': {
      title: 'Dark Mode Implementation',
      description: 'Adding dark mode support to Park UI components',
      code: getDarkModeExample(framework),
      components: ['Button', 'Card', 'Switch'],
      concepts: ['Dark mode', 'Theme switching', 'Color modes']
    },
    'data-table': {
      title: 'Interactive Data Table',
      description: 'Building data tables with sorting, filtering, and pagination',
      code: getDataTableExample(framework),
      components: ['Table', 'Button', 'Input', 'Pagination'],
      concepts: ['Data management', 'Sorting', 'Filtering', 'Pagination']
    },
    'modal-dialog': {
      title: 'Modal Dialog Patterns',
      description: 'Various modal dialog implementations and best practices',
      code: getModalDialogExample(framework),
      components: ['Dialog', 'Button', 'Input', 'Alert'],
      concepts: ['Modal dialogs', 'Focus management', 'Accessibility']
    },
    'dashboard-layout': {
      title: 'Dashboard Layout',
      description: 'Complete dashboard layout with sidebar and main content',
      code: getDashboardLayoutExample(framework),
      components: ['Card', 'Avatar', 'Button', 'Badge', 'Progress'],
      concepts: ['Layout design', 'Navigation', 'Data visualization']
    },
    'authentication-form': {
      title: 'Authentication Forms',
      description: 'Login and registration forms with validation',
      code: getAuthenticationExample(framework),
      components: ['Input', 'Button', 'Card', 'Alert', 'Link'],
      concepts: ['Authentication', 'Form handling', 'Security']
    }
  };

  const example = examples[exampleType];
  if (!example) {
    return generateFallbackExample(exampleType, framework);
  }

  return `# ${example.title}

${example.description}

## Components Used

${example.components.map((comp: string) => `- ${comp}`).join('\n')}

## Key Concepts

${example.concepts.map((concept: string) => `- ${concept}`).join('\n')}

## Implementation

### Prerequisites

Make sure you have these components installed:

\`\`\`bash
npx @park-ui/cli components add ${example.components.filter((c: string) => c !== 'All components').map((c: string) => c.toLowerCase()).join(' ')}
\`\`\`

### Code Example

${example.code}

## Usage Notes

- This example demonstrates best practices for ${exampleType.replace('-', ' ')}
- All components follow accessibility guidelines
- Styling uses Panda CSS for consistency
- Code is optimized for ${framework}

## Customization

You can customize this example by:
- Modifying the Panda CSS styles
- Adding additional validation rules  
- Integrating with your preferred state management
- Adapting the responsive breakpoints

## Related Examples

- [Form Validation](#form-validation) - Advanced form handling
- [Custom Theme](#custom-theme) - Theming and customization
- [Responsive Layout](#responsive-layout) - Layout patterns

For more examples, visit: [Park UI Examples](https://park-ui.com/${framework}/docs/examples)
`;
}

/**
 * Generate form validation example
 */
function getFormValidationExample(framework: string): string {
  const examples = {
    react: `\`\`\`tsx
import { useState } from 'react'
import { Card, CardContent, CardHeader } from '~/components/ui/card'
import { Input } from '~/components/ui/input'
import { Button } from '~/components/ui/button'
import { Alert } from '~/components/ui/alert'

interface FormData {
  email: string
  password: string
  confirmPassword: string
}

interface FormErrors {
  email?: string
  password?: string
  confirmPassword?: string
}

export default function ValidationForm() {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
    confirmPassword: ''
  })
  
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    
    // Email validation
    const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }
    
    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required'
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }
    
    // Confirm password validation
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      setSubmitSuccess(true)
      setFormData({ email: '', password: '', confirmPassword: '' })
    } catch (error) {
      console.error('Submission failed:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="max-w-md mx-auto">
      <CardHeader>
        <h2 className="text-2xl font-bold">Create Account</h2>
      </CardHeader>
      <CardContent>
        {submitSuccess && (
          <Alert variant="success" className="mb-4">
            Account created successfully!
          </Alert>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Input
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
              invalid={!!errors.email}
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">{errors.email}</p>
            )}
          </div>
          
          <div>
            <Input
              type="password"
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
              invalid={!!errors.password}
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">{errors.password}</p>
            )}
          </div>
          
          <div>
            <Input
              type="password"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData(prev => ({ ...prev, confirmPassword: e.target.value }))}
              invalid={!!errors.confirmPassword}
            />
            {errors.confirmPassword && (
              <p className="text-sm text-red-600 mt-1">{errors.confirmPassword}</p>
            )}
          </div>
          
          <Button 
            type="submit" 
            className="w-full"
            loading={isSubmitting}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
\`\`\``,

    vue: `\`\`\`vue
<template>
  <Card class="max-w-md mx-auto">
    <CardHeader>
      <h2 class="text-2xl font-bold">Create Account</h2>
    </CardHeader>
    <CardContent>
      <Alert v-if="submitSuccess" variant="success" class="mb-4">
        Account created successfully!
      </Alert>
      
      <form @submit.prevent="handleSubmit" class="space-y-4">
        <div>
          <Input
            v-model="formData.email"
            type="email"
            placeholder="Email address"
            :invalid="!!errors.email"
          />
          <p v-if="errors.email" class="text-sm text-red-600 mt-1">
            {{ errors.email }}
          </p>
        </div>
        
        <div>
          <Input
            v-model="formData.password"
            type="password"
            placeholder="Password"
            :invalid="!!errors.password"
          />
          <p v-if="errors.password" class="text-sm text-red-600 mt-1">
            {{ errors.password }}
          </p>
        </div>
        
        <div>
          <Input
            v-model="formData.confirmPassword"
            type="password"
            placeholder="Confirm password"
            :invalid="!!errors.confirmPassword"
          />
          <p v-if="errors.confirmPassword" class="text-sm text-red-600 mt-1">
            {{ errors.confirmPassword }}
          </p>
        </div>
        
        <Button 
          type="submit" 
          class="w-full"
          :loading="isSubmitting"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? 'Creating Account...' : 'Create Account' }}
        </Button>
      </form>
    </CardContent>
  </Card>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { Card, CardContent, CardHeader } from '~/components/ui/card'
import { Input } from '~/components/ui/input'
import { Button } from '~/components/ui/button'
import { Alert } from '~/components/ui/alert'

const formData = reactive({
  email: '',
  password: '',
  confirmPassword: ''
})

const errors = ref({})
const isSubmitting = ref(false)
const submitSuccess = ref(false)

const validateForm = () => {
  const newErrors = {}
  
  // Email validation
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/
  if (!formData.email) {
    newErrors.email = 'Email is required'
  } else if (!emailRegex.test(formData.email)) {
    newErrors.email = 'Please enter a valid email'
  }
  
  // Password validation
  if (!formData.password) {
    newErrors.password = 'Password is required'
  } else if (formData.password.length < 8) {
    newErrors.password = 'Password must be at least 8 characters'
  }
  
  // Confirm password validation
  if (formData.password !== formData.confirmPassword) {
    newErrors.confirmPassword = 'Passwords do not match'
  }
  
  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

const handleSubmit = async () => {
  if (!validateForm()) return
  
  isSubmitting.value = true
  try {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000))
    submitSuccess.value = true
    Object.assign(formData, { email: '', password: '', confirmPassword: '' })
  } catch (error) {
    console.error('Submission failed:', error)
  } finally {
    isSubmitting.value = false
  }
}
</script>
\`\`\``
  };

  return examples[framework as keyof typeof examples] || examples.react;
}

/**
 * Generate custom theme example
 */
function getCustomThemeExample(framework: string): string {
  return `\`\`\`typescript
// panda.config.ts
import { defineConfig } from '@pandacss/dev'
import { createPreset } from '@park-ui/panda-preset'

export default defineConfig({
  preflight: true,
  presets: [
    '@pandacss/preset-base',
    createPreset({
      accentColor: 'blue', // or custom color
      grayColor: 'neutral',
      borderRadius: 'md',
    }),
  ],
  theme: {
    extend: {
      tokens: {
        colors: {
          brand: {
            50: { value: '#eff6ff' },
            100: { value: '#dbeafe' },
            500: { value: '#3b82f6' },
            600: { value: '#2563eb' },
            900: { value: '#1e3a8a' },
          }
        }
      }
    }
  }
})
\`\`\`

\`\`\`${framework === 'vue' ? 'vue' : 'tsx'}
// Custom themed component
${framework === 'vue' ? '<template>' : ''}
<Button
  css={{
    bg: 'brand.500',
    color: 'white',
    _hover: { bg: 'brand.600' },
    _dark: { 
      bg: 'brand.600',
      _hover: { bg: 'brand.700' }
    }
  }}
>
  Custom Themed Button
</Button>
${framework === 'vue' ? '</template>' : ''}
\`\`\``;
}

/**
 * Generate responsive layout example
 */
function getResponsiveLayoutExample(framework: string): string {
  const examples = {
    react: `\`\`\`tsx
import { Card, CardContent, CardHeader } from '~/components/ui/card'
import { Button } from '~/components/ui/button'
import { Avatar } from '~/components/ui/avatar'

export default function ResponsiveGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {[1, 2, 3, 4, 5, 6].map(item => (
        <Card key={item} className="w-full">
          <CardHeader className="flex flex-row items-center gap-4">
            <Avatar src={\`/avatar-\${item}.jpg\`} fallback={item.toString()} />
            <div className="flex-1">
              <h3 className="font-semibold">Card Title {item}</h3>
              <p className="text-sm text-muted-foreground">Subtitle</p>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-sm mb-4">
              This is a responsive card that adapts to different screen sizes.
            </p>
            <Button className="w-full sm:w-auto">
              Action Button
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
\`\`\``
  };

  return examples[framework as keyof typeof examples] || examples.react;
}

/**
 * Generate dark mode example
 */
function getDarkModeExample(framework: string): string {
  return `\`\`\`${framework === 'vue' ? 'vue' : 'tsx'}
// Dark mode toggle component
${framework === 'vue' ? '<template>' : ''}
<div>
  <Switch 
    ${framework === 'vue' ? 'v-model' : 'checked'}="${framework === 'solid' ? 'darkMode()' : 'darkMode'}"
    ${framework === 'vue' ? '@update:model-value' : 'onChange'}="toggleDarkMode"
  />
  <Card css={{ 
    bg: { base: 'white', _dark: 'gray.800' },
    color: { base: 'black', _dark: 'white' }
  }}>
    <CardContent>
      <p>This card adapts to dark mode!</p>
    </CardContent>
  </Card>
</div>
${framework === 'vue' ? '</template>' : ''}
\`\`\``;
}

/**
 * Generate data table example
 */
function getDataTableExample(framework: string): string {
  return `\`\`\`${framework === 'vue' ? 'vue' : 'tsx'}
// Interactive data table with sorting and filtering
<div>
  <Input 
    placeholder="Search..." 
    ${framework === 'vue' ? 'v-model' : 'value'}="searchQuery"
    class="mb-4"
  />
  <Table>
    <TableHeader>
      <TableRow>
        <TableHead>Name</TableHead>
        <TableHead>Email</TableHead>
        <TableHead>Status</TableHead>
        <TableHead>Actions</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      ${framework === 'vue' ? '<TableRow v-for="user in filteredUsers" :key="user.id">' : '{filteredUsers.map(user => ('}
        ${framework === 'vue' ? '<TableCell>' : '<TableRow key={user.id}>'}
          ${framework === 'vue' ? '{{ user.name }}' : '<TableCell>{user.name}</TableCell>'}
        ${framework === 'vue' ? '</TableCell>' : '<TableCell>{user.email}</TableCell>'}
        ${framework === 'vue' ? '<TableCell>{{ user.email }}</TableCell>' : '<TableCell><Badge>{user.status}</Badge></TableCell>'}
        ${framework === 'vue' ? '<TableCell><Badge>{{ user.status }}</Badge></TableCell>' : '<TableCell>'}
        ${framework === 'vue' ? '<TableCell>' : ''}
          <Button size="sm">Edit</Button>
        ${framework === 'vue' ? '</TableCell>' : '</TableCell>'}
      ${framework === 'vue' ? '</TableRow>' : '</TableRow>'}
      ${framework === 'vue' ? '' : '))}'}
    </TableBody>
  </Table>
</div>
\`\`\``;
}

/**
 * Generate modal dialog example
 */
function getModalDialogExample(framework: string): string {
  return `\`\`\`${framework === 'vue' ? 'vue' : 'tsx'}
<Dialog ${framework === 'vue' ? 'v-model:open' : 'open'}="dialogOpen">
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Confirm Action</DialogTitle>
      <DialogDescription>
        Are you sure you want to continue? This action cannot be undone.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline" ${framework === 'vue' ? '@click' : 'onClick'}="() => ${framework === 'solid' ? 'setDialogOpen(false)' : 'setDialogOpen(false)'}">
        Cancel
      </Button>
      <Button ${framework === 'vue' ? '@click' : 'onClick'}="handleConfirm">
        Confirm
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
\`\`\``;
}

/**
 * Generate dashboard layout example
 */
function getDashboardLayoutExample(framework: string): string {
  return `\`\`\`${framework === 'vue' ? 'vue' : 'tsx'}
<div class="min-h-screen bg-gray-50 dark:bg-gray-900">
  <div class="grid grid-cols-12 gap-6 p-6">
    {/* Sidebar */}
    <aside class="col-span-12 lg:col-span-3">
      <Card>
        <CardContent class="p-6">
          <nav class="space-y-2">
            <Button variant="ghost" class="w-full justify-start">
              Dashboard
            </Button>
            <Button variant="ghost" class="w-full justify-start">
              Analytics
            </Button>
            <Button variant="ghost" class="w-full justify-start">
              Settings
            </Button>
          </nav>
        </CardContent>
      </Card>
    </aside>
    
    {/* Main Content */}
    <main class="col-span-12 lg:col-span-9">
      <div class="grid gap-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent class="p-6">
              <h3 class="text-sm font-medium">Total Users</h3>
              <p class="text-3xl font-bold">1,234</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent class="p-6">
              <h3 class="text-sm font-medium">Revenue</h3>
              <p class="text-3xl font-bold">$12,345</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent class="p-6">
              <h3 class="text-sm font-medium">Growth</h3>
              <p class="text-3xl font-bold">+23%</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  </div>
</div>
\`\`\``;
}

/**
 * Generate authentication example
 */
function getAuthenticationExample(framework: string): string {
  return `\`\`\`${framework === 'vue' ? 'vue' : 'tsx'}
<Card class="max-w-sm mx-auto">
  <CardHeader>
    <h2 class="text-2xl font-bold text-center">Sign In</h2>
  </CardHeader>
  <CardContent>
    <form class="space-y-4">
      <Input
        type="email"
        placeholder="Email"
        ${framework === 'vue' ? 'v-model' : 'value'}="email"
        required
      />
      <Input
        type="password"
        placeholder="Password"
        ${framework === 'vue' ? 'v-model' : 'value'}="password"
        required
      />
      <Button type="submit" class="w-full">
        Sign In
      </Button>
      <div class="text-center">
        <a href="/forgot-password" class="text-sm text-blue-600 hover:underline">
          Forgot password?
        </a>
      </div>
    </form>
  </CardContent>
</Card>
\`\`\``;
}

/**
 * Generate fallback example if type not found
 */
function generateFallbackExample(exampleType: string, framework: string): string {
  return `# ${exampleType.charAt(0).toUpperCase() + exampleType.slice(1)} Example

This example type is not currently available. Here's a basic Park UI component example instead:

## Basic Component Usage

\`\`\`${framework === 'vue' ? 'vue' : 'tsx'}
import { Button } from '~/components/ui/button'
import { Card, CardContent, CardHeader } from '~/components/ui/card'

${framework === 'vue' ? '<template>' : 'export default function Example() {'}
${framework === 'vue' ? '' : '  return ('}
    <Card>
      <CardHeader>
        <h2>Example Component</h2>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
${framework === 'vue' ? '</template>' : '  )'}
${framework === 'vue' ? '' : '}'}
\`\`\`

## Available Example Types

- \`form-validation\` - Complete form with validation
- \`custom-theme\` - Custom theming implementation  
- \`responsive-layout\` - Responsive grid layouts
- \`dark-mode\` - Dark mode implementation
- \`data-table\` - Interactive data tables
- \`modal-dialog\` - Modal dialog patterns
- \`dashboard-layout\` - Dashboard layouts
- \`authentication-form\` - Login/registration forms

For more examples, visit: [Park UI Examples](https://park-ui.com/${framework}/docs/examples)
`;
}