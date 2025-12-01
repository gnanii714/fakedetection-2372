import { useState, useRef } from "react";
import { Upload, FileText, Link as LinkIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

type DetectionType = "file" | "text" | "url";

interface DetectionInterfaceProps {
  onAnalyze: (data: {
    type: "image" | "video" | "text" | "url" | "document";
    content?: string;
    fileName?: string;
    fileSize?: number;
  }) => void;
  isAnalyzing: boolean;
}

export function DetectionInterface({ onAnalyze, isAnalyzing }: DetectionInterfaceProps) {
  const [activeTab, setActiveTab] = useState<DetectionType>("file");
  const [textContent, setTextContent] = useState("");
  const [urlContent, setUrlContent] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const getFileType = (file: File): "image" | "video" | "document" => {
    if (file.type.startsWith("image/")) return "image";
    if (file.type.startsWith("video/")) return "video";
    return "document";
  };

  const handleAnalyze = () => {
    if (activeTab === "file" && selectedFile) {
      const reader = new FileReader();
      reader.onload = () => {
        onAnalyze({
          type: getFileType(selectedFile),
          content: reader.result as string,
          fileName: selectedFile.name,
          fileSize: selectedFile.size,
        });
      };
      reader.readAsDataURL(selectedFile);
    } else if (activeTab === "text" && textContent.trim()) {
      onAnalyze({
        type: "text",
        content: textContent,
      });
    } else if (activeTab === "url" && urlContent.trim()) {
      onAnalyze({
        type: "url",
        content: urlContent,
      });
    }
  };

  const canAnalyze = 
    (activeTab === "file" && selectedFile) ||
    (activeTab === "text" && textContent.trim()) ||
    (activeTab === "url" && urlContent.trim());

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto"
    >
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as DetectionType)} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="file" className="flex items-center gap-2">
            <Upload className="h-4 w-4" />
            Upload File
          </TabsTrigger>
          <TabsTrigger value="text" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            Text Analysis
          </TabsTrigger>
          <TabsTrigger value="url" className="flex items-center gap-2">
            <LinkIcon className="h-4 w-4" />
            URL Check
          </TabsTrigger>
        </TabsList>

        <TabsContent value="file">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-all ${
              isDragging
                ? "border-primary bg-primary/5 scale-105"
                : "border-border hover:border-primary/50 hover:bg-accent/50"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileSelect}
              className="hidden"
              accept="image/*,video/*,.pdf,.doc,.docx"
            />
            <Upload className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            {selectedFile ? (
              <div>
                <p className="text-lg font-semibold text-foreground">{selectedFile.name}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            ) : (
              <div>
                <p className="text-lg font-semibold text-foreground mb-2">
                  Drag & drop your file here
                </p>
                <p className="text-sm text-muted-foreground">
                  or click to browse (Images, Videos, Documents)
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="text">
          <Textarea
            placeholder="Paste or type the text content you want to analyze for authenticity..."
            value={textContent}
            onChange={(e) => setTextContent(e.target.value)}
            className="min-h-[300px] resize-none text-base"
          />
        </TabsContent>

        <TabsContent value="url">
          <div className="space-y-4">
            <Input
              type="url"
              placeholder="https://example.com"
              value={urlContent}
              onChange={(e) => setUrlContent(e.target.value)}
              className="text-base"
            />
            <p className="text-sm text-muted-foreground">
              Enter a website URL to check for phishing, scams, or malicious content
            </p>
          </div>
        </TabsContent>
      </Tabs>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="mt-8 flex justify-center"
      >
        <Button
          size="lg"
          onClick={handleAnalyze}
          disabled={!canAnalyze || isAnalyzing}
          className="px-12 py-6 text-lg font-semibold"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            "Analyze Now"
          )}
        </Button>
      </motion.div>
    </motion.div>
  );
}
