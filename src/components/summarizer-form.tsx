"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Loader2, 
  Trash2, 
  Copy, 
  Check, 
  Send, 
  XCircle,
  Clock,
  Settings2
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { SummaryMode, SummaryTone, SummaryHistoryItem } from "@/lib/types";

export function SummarizerForm() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<SummaryMode>("short");
  const [tone, setTone] = useState<SummaryTone>("professional");
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<SummaryHistoryItem[]>([]);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem("summarize-ai-history");
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("summarize-ai-history", JSON.stringify(history));
  }, [history]);

  const handleSummarize = async () => {
    if (!text.trim()) {
      toast.error("Please enter some text to summarize.");
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, mode, tone }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate summary");
      }

      setResult(data.summary);
      
      // Add to history
      const newItem: SummaryHistoryItem = {
        id: Math.random().toString(36).substring(7),
        originalText: text,
        summary: data.summary,
        mode,
        tone,
        createdAt: Date.now(),
      };
      
      setHistory(prev => [newItem, ...prev].slice(0, 10)); // Keep last 10
      toast.success("Summary generated successfully!");
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result);
      setCopied(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleClear = () => {
    setText("");
    setResult(null);
  };

  const removeFromHistory = (id: string) => {
    setHistory(prev => prev.filter(item => item.id !== id));
    toast.info("Removed from history.");
  };

  return (
    <div id="summarize" className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Main Form */}
      <div className="lg:col-span-2 space-y-6">
        <Card className="border-border/60 bg-card/50 backdrop-blur-sm shadow-xl overflow-hidden">
          <CardHeader className="pb-3 border-b border-border/40 bg-muted/30">
            <CardTitle className="flex items-center text-lg font-semibold">
              <Settings2 className="mr-2 h-5 w-5 text-primary" />
              Summarization Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-6">
            {/* Input Section */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <Label htmlFor="text-input" className="text-sm font-medium">Original Text</Label>
                <span className="text-xs text-muted-foreground">{text.length} characters</span>
              </div>
              <Textarea
                id="text-input"
                placeholder="Paste your long text here (articles, essays, etc.)..."
                className="min-h-[250px] resize-none border-border/60 bg-background/50 focus:ring-primary/20"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-6">
              <div className="flex-1 space-y-3">
                <Label className="text-sm font-medium">Summary Length</Label>
                <Tabs value={mode} onValueChange={(v) => setMode(v as SummaryMode)} className="w-full">
                  <TabsList className="grid w-full grid-cols-3 bg-muted/50">
                    <TabsTrigger value="short">Short</TabsTrigger>
                    <TabsTrigger value="detailed">Detailed</TabsTrigger>
                    <TabsTrigger value="bullet">Bullets</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <div className="flex-1 space-y-3">
                <Label className="text-sm font-medium">Tone Adjustment</Label>
                <Select value={tone} onValueChange={(v) => setTone(v as SummaryTone)}>
                  <SelectTrigger className="bg-background/50 border-border/60">
                    <SelectValue placeholder="Select tone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="simple">Simple / Clear</SelectItem>
                    <SelectItem value="student">Student Friendly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex justify-between border-t border-border/40 bg-muted/20 py-4">
            <Button variant="ghost" size="sm" onClick={handleClear} className="text-muted-foreground hover:text-destructive">
              <Trash2 className="mr-2 h-4 w-4" />
              Clear Input
            </Button>
            <Button onClick={handleSummarize} disabled={isLoading} className="rounded-full px-6">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Summarizing...
                </>
              ) : (
                <>
                  <Send className="mr-2 h-4 w-4" />
                  Generate Summary
                </>
              )}
            </Button>
          </CardFooter>
        </Card>

        {/* Result Section */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <Card className="border-primary/20 bg-primary/5 backdrop-blur-sm shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                  <Button variant="ghost" size="icon" onClick={() => setResult(null)} className="h-8 w-8 text-muted-foreground">
                    <XCircle className="h-5 w-5" />
                  </Button>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg">AI Summary</CardTitle>
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider">{mode}</Badge>
                    <Badge variant="outline" className="text-[10px] uppercase tracking-wider">{tone}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="pt-2">
                  <div className="prose prose-invert max-w-none text-foreground/90 leading-relaxed whitespace-pre-wrap">
                    {result}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end pt-4 border-t border-primary/10">
                  <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2 bg-background/50 border-primary/20 hover:bg-primary/10">
                    {copied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
                    {copied ? "Copied" : "Copy to Clipboard"}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* History Sidebar */}
      <div className="space-y-6">
        <Card className="border-border/60 bg-card/50 backdrop-blur-sm sticky top-24">
          <CardHeader className="pb-3 border-b border-border/40">
            <CardTitle className="flex items-center text-md font-semibold">
              <Clock className="mr-2 h-5 w-5 text-primary" />
              Recent History
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0 max-h-[600px] overflow-y-auto">
            {history.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <p className="text-sm text-muted-foreground">No recent summaries.</p>
                <p className="text-xs text-muted-foreground/60">Your history will appear here once you generate some summaries.</p>
              </div>
            ) : (
              <div className="divide-y divide-border/40">
                {history.map((item) => (
                  <div key={item.id} className="p-4 hover:bg-muted/30 transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">
                        {new Date(item.createdAt).toLocaleDateString()} • {item.mode}
                      </span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => removeFromHistory(item.id)}
                        className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <p 
                      className="text-xs text-foreground/70 line-clamp-2 cursor-pointer hover:text-primary transition-colors"
                      onClick={() => {
                        setText(item.originalText);
                        setResult(item.summary);
                        setMode(item.mode);
                        setTone(item.tone);
                        window.scrollTo({ top: document.getElementById('summarize')?.offsetTop ? document.getElementById('summarize')!.offsetTop - 100 : 0, behavior: 'smooth' });
                      }}
                    >
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
          {history.length > 0 && (
            <CardFooter className="p-3 bg-muted/20 border-t border-border/40">
              <Button 
                variant="ghost" 
                size="sm" 
                className="w-full text-xs text-muted-foreground hover:text-foreground"
                onClick={() => {
                  setHistory([]);
                  localStorage.removeItem("summarize-ai-history");
                  toast.info("History cleared.");
                }}
              >
                Clear All History
              </Button>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  );
}
