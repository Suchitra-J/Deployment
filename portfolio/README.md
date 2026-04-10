# Modern Developer Portfolio

A sleek, responsive, and highly animated personal portfolio website built with Next.js 15, React, TypeScript, and Framer Motion.

## 🚀 Tech Stack

- **Framework:** [Next.js (App Router)](https://nextjs.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Components:** [shadcn/ui](https://ui.shadcn.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Type Safety:** [TypeScript](https://www.typescriptlang.org/)

## 🛠️ Getting Started

### Prerequisites

- Node.js (Latest LTS version recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

```
/app          # App router pages and layouts
/components   # Reusable UI components
/lib          # Utility functions and shared logic
/public       # Static assets (images, fonts)
/styles       # Global styles (Tailwind 4 configuration)
```

## 🚢 Deployment (Vercel)

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme).

1. Push your code to a GitHub/GitLab/Bitbucket repository.
2. Import your project into Vercel.
3. Vercel will automatically detect Next.js and deploy your application.

## ⚙️ Environment Setup

No specific environment variables are required for the basic portfolio. However, if you add features like a backend contact form or analytics, you should create a `.env.local` file:

```env
# Example environment variables
NEXT_PUBLIC_ANALYTICS_ID=your_id
CONTACT_FORM_API_KEY=your_key
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
