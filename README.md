
# Mal-Collect

This is a code bundle for Mal-Collect. The original project is available at https://www.figma.com/design/YOJBIkLKdGEWoLYyoWepLf/Mal-Collect.

## Local development

1. Install dependencies:

   npm install

2. Start the development server:

   npm run dev

## Environment variables

Create a .env file in the project root when deploying or running locally with custom API settings.

Supported variables:

- VITE_INVENTORY_API_URL
- VITE_INVENTORY_API_KEY

You can copy from .env.example:

copy .env.example .env

## Production build

Build and preview locally:

1. npm run build
2. npm run preview

## Deploy on Vercel

This repository includes vercel.json with SPA rewrite support.

1. Push this repository to GitHub.
2. Import the project in Vercel.
3. Set Framework Preset to Vite (auto-detected in most cases).
4. Add environment variables in Vercel Project Settings:
   - VITE_INVENTORY_API_URL
   - VITE_INVENTORY_API_KEY
5. Deploy.

Build settings for Vercel:

- Build Command: npm run build
- Output Directory: dist

## Deploy on Netlify

This repository includes netlify.toml with SPA redirect support.

1. Push this repository to GitHub.
2. Import the project in Netlify.
3. Configure build settings:
   - Build command: npm run build
   - Publish directory: dist
4. Add environment variables in Site Settings:
   - VITE_INVENTORY_API_URL
   - VITE_INVENTORY_API_KEY
5. Deploy.
  