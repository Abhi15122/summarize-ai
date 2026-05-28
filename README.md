# SummarizeAI 🚀

A modern, high-performance AI-powered text summarization platform built with Next.js 14, Groq, and Tailwind CSS.

![SummarizeAI Preview](https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200)

## ✨ Features

- **Instant Summarization**: Powered by Groq's Llama 3 for near-instant inference.
- **Multiple Modes**: 
  - **Short**: Quick 1-2 sentence overview.
  - **Detailed**: Comprehensive breakdown of key points.
  - **Bullet Points**: Organized list of main takeaways.
- **Tone Customization**:
  - **Professional**: Formal and business-ready.
  - **Simple**: Easy-to-understand, jargon-free language.
  - **Student Friendly**: Educational and explanatory tone.
- **Premium UI**: 
  - Glassmorphism effects and smooth Framer Motion animations.
  - Dark mode by default for a sleek SaaS feeling.
  - Fully responsive design (Mobile, Tablet, Desktop).
- **History Tracking**: Recent summaries saved locally in your browser.
- **Productivity Tools**: One-click copy, character counter, and quick clear.

## 🛠 Tech Stack

- **Framework**: [Next.js 14 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **AI Backend**: [Groq Cloud SDK](https://groq.com/)
- **Icons**: [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- Groq API Key (Get it at [console.groq.com](https://console.groq.com/))

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/summarize-ai.git
   cd summarize-ai
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```text
summarize-ai/
├── src/
│   ├── app/            # Next.js App Router routes
│   │   ├── api/        # Backend API routes (Groq integration)
│   │   └── layout.tsx  # Global layout & provider setup
│   ├── components/     # Reusable UI components
│   │   ├── ui/         # Shadcn base components
│   │   └── ...         # Custom features (SummarizerForm, Hero, etc.)
│   ├── lib/            # Utilities and type definitions
│   └── ...
├── public/             # Static assets
└── ... configuration files
```

## 🚢 Deployment

The easiest way to deploy is using the [Vercel Platform](https://vercel.com/new).

1. Push your code to GitHub.
2. Import the project in Vercel.
3. Add `GROQ_API_KEY` to your environment variables.
4. Deploy!

## 📄 License

MIT License - feel free to use this project for your own purposes!
