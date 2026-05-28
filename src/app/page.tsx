import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { SummarizerForm } from "@/components/summarizer-form";
import { 
  Zap, 
  Shield, 
  Settings, 
  BarChart3, 
  Type, 
  Layers 
} from "lucide-react";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        
        {/* Summarizer Section */}
        <section className="container px-4 py-12 md:py-24 border-t border-border/40">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Try SummarizeAI</h2>
            <p className="mt-4 text-muted-foreground max-w-[600px]">
              Experience the power of our advanced LLM. Select your mode and tone, and let AI do the heavy lifting.
            </p>
          </div>
          <SummarizerForm />
        </section>

        {/* Features Section */}
        <section id="features" className="container px-4 py-24 border-t border-border/40">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Zap className="h-10 w-10 text-primary" />}
              title="Lightning Fast"
              description="Get summaries in milliseconds powered by Groq's high-speed inference engine."
            />
            <FeatureCard 
              icon={<Settings className="h-10 w-10 text-primary" />}
              title="Customizable Modes"
              description="Choose between short, detailed, or bulleted summaries to get exactly what you need."
            />
            <FeatureCard 
              icon={<Type className="h-10 w-10 text-primary" />}
              title="Tone Adjustment"
              description="Adapt the summary tone to be professional, simple, or student-friendly."
            />
            <FeatureCard 
              icon={<Shield className="h-10 w-10 text-primary" />}
              title="Secure & Private"
              description="Your data is processed securely and never stored on our servers permanently."
            />
            <FeatureCard 
              icon={<Layers className="h-10 w-10 text-primary" />}
              title="History Tracking"
              description="Access your recent summaries anytime with built-in local history management."
            />
            <FeatureCard 
              icon={<BarChart3 className="h-10 w-10 text-primary" />}
              title="Character Counting"
              description="Keep track of your input length with real-time character counting."
            />
          </div>
        </section>

        {/* How it Works */}
        <section id="how-it-works" className="bg-muted/30 py-24">
          <div className="container px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight">How it Works</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <Step 
                number="1"
                title="Paste Text"
                description="Copy and paste the long text you want to summarize into the input field."
              />
              <Step 
                number="2"
                title="Configure AI"
                description="Select your preferred summary length and tone adjustment settings."
              />
              <Step 
                number="3"
                title="Get Summary"
                description="Click generate and watch our AI create a perfect summary in seconds."
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex flex-col p-8 rounded-2xl border border-border/40 bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-colors shadow-sm">
      <div className="mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function Step({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="h-12 w-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl mb-6 shadow-lg shadow-primary/20">
        {number}
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-muted-foreground max-w-[250px]">{description}</p>
    </div>
  );
}
