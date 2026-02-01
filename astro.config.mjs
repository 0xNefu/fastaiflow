import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ai.txchya.com',
  integrations: [
    starlight({
      title: 'Txchya Documentation',
      description: 'How Txchya works: architecture, usage, and transparency.',
      customCss: ['./src/styles/docs.css'],
      // CORRECT: Change 'socialLinks' to 'social'
      social: {
        github: 'https://github.com/0xNefu/ai-txchya-com',
        discord: 'https://t.me/txchyon',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Introduction', slug: 'getting-started/intro' },
            { label: 'Quick Start', slug: 'getting-started/quick-start' },
          ]
        },
        {
          label: 'Understanding Txchya',
          items: [
            { label: 'Architecture', slug: 'understanding/architecture' },
            { label: 'Knowledge Bases', slug: 'understanding/knowledge-bases' },
            { label: 'Decision Routing', slug: 'understanding/routing' },
          ]
        },
        {
          label: 'Using Txchya',
          items: [
            { label: 'Effective Prompts', slug: 'usage/prompts' },
            { label: 'Domain Guides', slug: 'usage/domains' },
            { label: 'Best Practices', slug: 'usage/best-practices' },
          ]
        },
        {
          label: 'Transparency',
          items: [
            { label: 'Data Sources', slug: 'transparency/sources' },
            { label: 'Methodology', slug: 'transparency/methodology' },
            { label: 'Limitations', slug: 'transparency/limitations' },
          ]
        }
      ],
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});