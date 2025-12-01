import { motion } from "framer-motion";
import { CheckCircle2, XCircle, AlertTriangle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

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

interface AnalysisResultsProps {
  result: AnalysisResult;
}

export function AnalysisResults({ result }: AnalysisResultsProps) {
  const statusConfig = {
    authentic: {
      icon: CheckCircle2,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
      borderColor: "border-green-500/20",
      label: "Authentic",
      description: "This content appears to be genuine and unaltered",
    },
    fake: {
      icon: XCircle,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
      borderColor: "border-red-500/20",
      label: "Fake Detected",
      description: "This content shows signs of manipulation or fabrication",
    },
    suspicious: {
      icon: AlertTriangle,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
      borderColor: "border-yellow-500/20",
      label: "Suspicious",
      description: "This content has some concerning indicators that warrant caution",
    },
  };

  const config = statusConfig[result.status];
  const StatusIcon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto space-y-6"
    >
      <Card className={`border-2 ${config.borderColor} ${config.bgColor}`}>
        <CardHeader className="text-center pb-4">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="flex justify-center mb-4"
          >
            <div className={`p-6 rounded-full ${config.bgColor}`}>
              <StatusIcon className={`h-16 w-16 ${config.color}`} />
            </div>
          </motion.div>
          <CardTitle className="text-3xl font-bold">{config.label}</CardTitle>
          <p className="text-muted-foreground mt-2">{config.description}</p>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Confidence Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-4xl font-bold">{result.confidence}%</span>
                <span className={`text-sm ${config.color} font-semibold`}>
                  {result.confidence >= 85 ? "High" : result.confidence >= 60 ? "Medium" : "Low"}
                </span>
              </div>
              <Progress value={result.confidence} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Model Accuracy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-4xl font-bold">{result.accuracy}%</span>
                <span className="text-sm text-green-500 font-semibold">Excellent</span>
              </div>
              <Progress value={result.accuracy} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Processing Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <span className="text-2xl font-bold">
                {(result.processingTime / 1000).toFixed(2)}s
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detailed Analysis Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {result.breakdown.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{item.category}</h4>
                <span className="text-sm font-medium">{item.score.toFixed(1)}%</span>
              </div>
              <Progress value={item.score} className="h-2" />
              <p className="text-sm text-muted-foreground">{item.details}</p>
            </motion.div>
          ))}
        </CardContent>
      </Card>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-center text-sm text-muted-foreground"
      >
        <p>Analysis completed at {new Date().toLocaleTimeString()}</p>
      </motion.div>
    </motion.div>
  );
}
