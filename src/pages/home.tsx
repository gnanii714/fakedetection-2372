import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Target, Layers, Upload, Search, CheckCircle } from "lucide-react";
import { DetectionInterface } from "@/components/detection/DetectionInterface";
import { AnalysisResults } from "@/components/detection/AnalysisResults";
import { apiClient } from "@/lib/api-client";
import { useMutation } from "@tanstack/react-query";
import { siteConfig } from "@/config";

interface AnalysisResult {
  status: "authentic" | "fake" | "suspicious";
  confidence: number;
  accuracy: number;
  breakdown: {
    category: string;
    score: number;
    details: string;
  }[];
  processingTime: number;
}

export default function Home() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);

  const analyzeMutation = useMutation({
    mutationFn: async (data: {
      type: "image" | "video" | "text" | "url" | "document";
      content?: string;
      fileName?: string;
      fileSize?: number;
    }) => {
      const response = await apiClient.detection.analyze.$post({
        json: data,
      });
      return response.json();
    },
    onSuccess: (data) => {
      if (data.success && data.result) {
        setAnalysisResult(data.result);
      }
    },
  });

  const handleAnalyze = (data: any) => {
    setAnalysisResult(null);
    analyzeMutation.mutate(data);
  };

  const features = [
    {
      icon: Shield,
      title: "AI-Powered Detection",
      description: "Advanced machine learning algorithms trained on millions of samples to identify fake content with exceptional accuracy.",
    },
    {
      icon: Target,
      title: "99% Accuracy Rate",
      description: "Industry-leading detection accuracy backed by continuous learning and improvement from real-world data.",
    },
    {
      icon: Layers,
      title: "Multi-Format Support",
      description: "Analyze images, videos, text, documents, and URLs all in one powerful platform.",
    },
    {
      icon: Zap,
      title: "Fast Processing",
      description: "Get results in seconds with our optimized detection pipeline and cloud infrastructure.",
    },
  ];

  const howItWorks = [
    {
      step: 1,
      icon: Upload,
      title: "Upload Content",
      description: "Select the type of content you want to verify and upload it to our secure platform.",
    },
    {
      step: 2,
      icon: Search,
      title: "AI Analysis",
      description: "Our advanced AI models analyze multiple factors including metadata, patterns, and inconsistencies.",
    },
    {
      step: 3,
      icon: CheckCircle,
      title: "Get Results",
      description: "Receive detailed analysis with confidence scores and breakdown of detection factors.",
    },
  ];

  return (
    <div className="min-h-screen">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />
        
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2di0yaDRWMTBoLTRWNmgtMnY0aC00djJoNHY0aDJ6TTYgNDZ2LTJINFY0MGgydi00aDJ2NGg0djJINnYtMkg0ek00NCA0NnYtMmgtNHYtMmg0di00aDJ2NGg0djJoLTR2Mkg0NHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40" />

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="flex justify-center mb-6">
              <motion.img
                src="/shield-icon.png"
                alt="Shield Icon"
                className="h-24 w-24"
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              {siteConfig.name}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              {siteConfig.tagline}
            </p>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Detect fake content with high accuracy using advanced AI technology. Protect yourself from misinformation, deepfakes, and fraudulent content.
            </p>
          </motion.div>

          <div className="mb-24">
            {analysisResult ? (
              <div className="space-y-8">
                <AnalysisResults result={analysisResult} />
                <div className="flex justify-center">
                  <button
                    onClick={() => setAnalysisResult(null)}
                    className="text-primary hover:underline font-medium"
                  >
                    Analyze Another Item
                  </button>
                </div>
              </div>
            ) : (
              <DetectionInterface
                onAnalyze={handleAnalyze}
                isAnalyzing={analyzeMutation.isPending}
              />
            )}
          </div>
        </div>
      </div>

      <section className="py-24 bg-accent/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Advanced technology designed to keep you safe from fake content
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-background rounded-lg p-6 border border-border hover:border-primary/50 transition-all hover:shadow-lg"
              >
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Simple, fast, and accurate detection in three easy steps
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
              <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 -translate-y-1/2 opacity-30" />
              
              {howItWorks.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.5 }}
                  className="relative bg-background rounded-lg p-8 border border-border text-center"
                >
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gradient-to-br from-blue-600 to-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold shadow-lg">
                    {item.step}
                  </div>
                  <div className="mt-4 mb-6 flex justify-center">
                    <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center">
                      <item.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Detect Fake Content?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Start protecting yourself from misinformation and deepfakes today with our AI-powered detection system.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
            >
              Start Analyzing Now
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
