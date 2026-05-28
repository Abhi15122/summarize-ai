"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24">
      {/* Background Gradients */}
      <div className="absolute top-0 -z-10 h-full w-full bg-background">
        <div className="absolute bottom-auto left-auto right-0 top-0 h-[500px] w-[500px] -translate-x-[30%] translate-y-[20%] rounded-full bg-[rgba(173,109,244,0.15)] opacity-50 blur-[80px]"></div>
        <div className="absolute bottom-0 left-0 right-auto top-auto h-[500px] w-[500px] -translate-y-[20%] translate-x-[30%] rounded-full bg-[rgba(64,158,255,0.15)] opacity-50 blur-[80px]"></div>
      </div>

      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6"
          >
            <Sparkles className="mr-2 h-4 w-4" />
            <span>AI-Powered Summarization</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Read Less, <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">Understand More</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 max-w-[700px] text-lg text-muted-foreground md:text-xl"
          >
            Transform any long article, essay, or document into a concise summary in seconds. 
            Customize the length and tone to suit your needs perfectly.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link 
              href="#summarize" 
              className={cn(buttonVariants({ size: "lg" }), "rounded-full px-8 h-12 text-base font-semibold")}
            >
              Get Started Free <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base font-semibold">
              View Examples
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
