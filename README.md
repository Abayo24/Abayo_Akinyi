# Abayo Akinyi Portfolio

A modern, responsive portfolio showcasing my work as a Full Stack Software Developer. Built with Next.js 15, TypeScript, Tailwind CSS, Framer Motion, and shadcn/ui. The site highlights my projects, skills, experience, and provides an easy way for potential clients and employers to get in touch.

## Live Demo

🌐 https://abayo-dev.vercel.app

## Preview

![Portfolio Preview](public/og-image.png)

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- shadcn/ui
- Lucide React
- Next Themes

## Features

- Responsive design for desktop, tablet, and mobile
- Dark and light mode
- Smooth animations and scroll effects
- Interactive project showcase
- Skills and technologies section
- Professional experience timeline
- Certifications section
- Contact links and floating WhatsApp button
- SEO optimized
- Open Graph metadata
- Dynamic sitemap and robots.txt

## Getting Started

Clone the repository.

```bash
git clone https://github.com/yourusername/portfolio.git
```

Navigate into the project.

```bash
cd portfolio
```

Install dependencies.

```bash
npm install
```

Start the development server.

```bash
npm run dev
```

Open http://localhost:3000 to view the project.

## Project Structure

```text
app/
components/
components/sections/
components/ui/
lib/
public/
styles/
```

## Customization

Most portfolio content is managed from:

```text
lib/data.ts
```

Update this file to modify:

- Personal information
- Skills
- Experience
- Projects
- Certifications
- Testimonials
- Social links

Replace the following before deploying your own version:

- `public/resume.pdf`
- `public/og-image.png`
- `public/favicon.ico`

The WhatsApp button and contact card use `profile.whatsapp` in `lib/data.ts`; set it to your own number.

## Performance

- App Router
- Server Components
- Image optimization
- Code splitting
- Responsive images
- SEO best practices
- Accessible UI components

## Deployment

Deploy easily with Vercel.

```bash
npx vercel
```

Or connect the repository to Vercel for automatic deployments on every push.

## Contact

**Abayo Akinyi**

Portfolio: https://abayo-dev.vercel.app

LinkedIn: https://www.linkedin.com/in/abayo

Email: akinyi.dev@gmail.com

## License

This project is open source and available under the MIT License.