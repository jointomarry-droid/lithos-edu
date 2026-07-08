"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Image,
  Mic,
  FileText,
  Upload,
  Play,
  Download,
  Copy,
  Eye,
  Sparkles,
  Brain,
  CheckCircle,
  Clock,
  Zap,
  Camera,
  File,
  Volume2,
  ScanText,
  BarChart3,
  RefreshCw,
} from "lucide-react";

const modalities = [
  { id: "ocr", label: "OCR / Document Scan", icon: ScanText, color: "bg-fin-orange/10 text-fin-orange", description: "Extract text from images, PDFs, and handwritten documents" },
  { id: "image", label: "Image Analysis", icon: Image, color: "bg-report-blue/10 text-report-blue", description: "Analyze student photos, classroom scenes, and visual content" },
  { id: "voice", label: "Speech Processing", icon: Volume2, color: "bg-report-green/10 text-report-green", description: "Transcribe lectures, voice commands, and audio notes" },
  { id: "document", label: "Document Understanding", icon: FileText, color: "bg-purple-500/10 text-purple-500", description: "Parse certificates, transcripts, and official documents" },
];

const recentScans = [
  { name: "Student ID Card - Emma Wilson", type: "ocr", status: "completed", accuracy: 98.5, time: "5 min ago", fields: ["Name", "ID", "Grade", "Photo"] },
  { name: "Admission Form - PDF", type: "document", status: "completed", accuracy: 96.2, time: "1 hour ago", fields: ["Name", "Address", "Parent Info", "Medical"] },
  { name: "Classroom Photo - Grade 10", type: "image", status: "completed", accuracy: 94.8, time: "2 hours ago", objects: ["12 students", "1 teacher", "Whiteboard"] },
  { name: "Lecture Recording - Biology", type: "voice", status: "processing", accuracy: 0, time: "In progress...", duration: "45 min" },
  { name: "Fee Receipt - Batch Upload", type: "ocr", status: "completed", accuracy: 99.1, time: "3 hours ago", count: 23 },
];

export default function MultimodalPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeModality, setActiveModality] = useState("ocr");
  const [dragOver, setDragOver] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState<null | { type: string; data: Record<string, string> }>(null);

  const handleUpload = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setResult({
        type: "ocr",
        data: {
          "Student Name": "Emma Wilson",
          "Student ID": "STU-001",
          "Grade": "10-A",
          "Date of Birth": "2010-03-15",
          "Parent/Guardian": "Sarah Wilson",
          "Phone": "+1 (555) 123-4567",
          "Email": "sarah.wilson@email.com",
          "Blood Group": "O+",
          "Allergies": "None",
          "Emergency Contact": "+1 (555) 987-6543",
        },
      });
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/multimodal" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Multimodal Lab"
          subtitle="Process images, voice, and documents with AI"
          actions={
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-fin-orange text-white rounded-lg text-xs font-medium">
              <Upload className="h-3.5 w-3.5" />
              Upload File
            </button>
          }
        />

        <div className="p-6">
          {/* Modality selector */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {modalities.map((mod) => (
              <button
                key={mod.id}
                onClick={() => setActiveModality(mod.id)}
                className={`text-left bg-surface rounded-xl p-5 border transition-all ${
                  activeModality === mod.id
                    ? "border-fin-orange ring-2 ring-fin-orange/20"
                    : "border-hairline hover:border-ink/10"
                }`}
              >
                <div className={`w-10 h-10 rounded-lg ${mod.color} flex items-center justify-center mb-3`}>
                  <mod.icon className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-medium text-ink mb-1">{mod.label}</h4>
                <p className="text-xs text-ink-muted leading-relaxed">{mod.description}</p>
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Upload/Processing area */}
            <div className="lg:col-span-2">
              <div className="bg-surface rounded-xl border border-hairline overflow-hidden">
                {/* Upload zone */}
                <div
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={(e) => { e.preventDefault(); setDragOver(false); handleUpload(); }}
                  className={`p-12 border-2 border-dashed transition-colors cursor-pointer ${
                    dragOver ? "border-fin-orange bg-fin-orange/5" : "border-hairline hover:border-ink/20"
                  }`}
                  onClick={handleUpload}
                >
                  {processing ? (
                    <div className="text-center">
                      <div className="w-16 h-16 border-4 border-fin-orange/20 border-t-fin-orange rounded-full animate-spin mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-ink mb-2">Processing...</h3>
                      <p className="text-sm text-ink-muted">Analyzing document with AI vision model</p>
                      <div className="mt-4 max-w-xs mx-auto">
                        <div className="w-full h-2 bg-canvas rounded-full">
                          <motion.div
                            initial={{ width: "0%" }}
                            animate={{ width: "100%" }}
                            transition={{ duration: 2.5 }}
                            className="h-full bg-fin-orange rounded-full"
                          />
                        </div>
                      </div>
                    </div>
                  ) : result ? (
                    <div>
                      <div className="flex items-center gap-2 mb-4">
                        <CheckCircle className="h-5 w-5 text-semantic-success" />
                        <h3 className="text-lg font-medium text-ink">Extraction Complete</h3>
                        <span className="px-2 py-0.5 bg-semantic-success/10 text-semantic-success text-xs font-medium rounded">98.5% accuracy</span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        {Object.entries(result.data).map(([key, value]) => (
                          <div key={key} className="bg-canvas rounded-lg p-3">
                            <div className="text-[10px] text-ink-muted mb-1">{key}</div>
                            <div className="text-sm font-medium text-ink">{value}</div>
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 mt-4">
                        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-ink text-white rounded-lg text-xs font-medium">
                          <Download className="h-3.5 w-3.5" />
                          Export JSON
                        </button>
                        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                          <Copy className="h-3.5 w-3.5" />
                          Copy
                        </button>
                        <button
                          onClick={() => setResult(null)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted"
                        >
                          <RefreshCw className="h-3.5 w-3.5" />
                          New Scan
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="w-16 h-16 rounded-2xl bg-canvas flex items-center justify-center mx-auto mb-4">
                        {activeModality === "ocr" && <ScanText className="h-8 w-8 text-ink-tertiary" />}
                        {activeModality === "image" && <Image className="h-8 w-8 text-ink-tertiary" />}
                        {activeModality === "voice" && <Mic className="h-8 w-8 text-ink-tertiary" />}
                        {activeModality === "document" && <FileText className="h-8 w-8 text-ink-tertiary" />}
                      </div>
                      <h3 className="text-lg font-medium text-ink mb-2">
                        {activeModality === "ocr" && "Upload document or image for OCR"}
                        {activeModality === "image" && "Upload image for analysis"}
                        {activeModality === "voice" && "Upload audio for transcription"}
                        {activeModality === "document" && "Upload document for parsing"}
                      </h3>
                      <p className="text-sm text-ink-muted mb-4">
                        Drag and drop or click to browse. Supports PDF, PNG, JPG, MP3, DOCX.
                      </p>
                      <div className="flex items-center justify-center gap-4 text-xs text-ink-tertiary">
                        <span>Max 50MB</span>
                        <span>&middot;</span>
                        <span>AI-powered extraction</span>
                        <span>&middot;</span>
                        <span>Structured output</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* AI Vision Preview */}
                {activeModality === "image" && (
                  <div className="p-6 border-t border-hairline">
                    <div className="flex items-center gap-2 mb-3">
                      <Camera className="h-4 w-4 text-fin-orange" />
                      <span className="text-xs font-medium text-ink-muted uppercase tracking-wider">AI Vision Preview</span>
                    </div>
                    <div className="bg-canvas rounded-xl p-8 flex items-center justify-center">
                      <div className="text-center">
                        <Image className="h-12 w-12 text-ink-tertiary mx-auto mb-3" />
                        <p className="text-sm text-ink-muted">Upload an image to see AI vision analysis</p>
                        <p className="text-xs text-ink-tertiary mt-1">Object detection, face recognition, scene understanding</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Voice waveform preview */}
                {activeModality === "voice" && (
                  <div className="p-6 border-t border-hairline">
                    <div className="flex items-center gap-2 mb-3">
                      <Mic className="h-4 w-4 text-fin-orange" />
                      <span className="text-xs font-medium text-ink-muted uppercase tracking-wider">Audio Processing</span>
                    </div>
                    <div className="bg-canvas rounded-xl p-6">
                      <div className="flex items-end gap-1 h-16 justify-center">
                        {Array.from({ length: 40 }).map((_, i) => (
                          <div
                            key={i}
                            className="w-1.5 bg-fin-orange rounded-full"
                            style={{ height: `${20 + Math.random() * 60}%`, opacity: 0.3 + Math.random() * 0.7 }}
                          />
                        ))}
                      </div>
                      <div className="flex items-center justify-center gap-4 mt-4">
                        <button className="p-2 rounded-full bg-ink text-white"><Play className="h-4 w-4" /></button>
                        <span className="text-xs text-ink-muted">00:00 / 45:00</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right sidebar - Recent scans */}
            <div className="space-y-6">
              <div className="bg-surface rounded-xl border border-hairline">
                <div className="px-5 py-4 border-b border-hairline">
                  <h3 className="font-medium text-ink">Recent Scans</h3>
                </div>
                <div className="divide-y divide-hairline/50">
                  {recentScans.map((scan, i) => (
                    <div key={i} className="px-5 py-3 hover:bg-canvas/50 transition-colors">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink line-clamp-1">{scan.name}</span>
                        {scan.status === "completed" ? (
                          <CheckCircle className="h-3.5 w-3.5 text-semantic-success flex-shrink-0" />
                        ) : (
                          <RefreshCw className="h-3.5 w-3.5 text-fin-orange animate-spin flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center justify-between text-[10px] text-ink-muted">
                        <span className="capitalize">{scan.type}</span>
                        {scan.accuracy > 0 && <span>{scan.accuracy}% accuracy</span>}
                        <span>{scan.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Supported formats */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-3">Supported Formats</h3>
                <div className="space-y-2">
                  {[
                    { modality: "OCR", formats: "PDF, PNG, JPG, TIFF, BMP" },
                    { modality: "Image", formats: "PNG, JPG, WEBP, GIF" },
                    { modality: "Voice", formats: "MP3, WAV, M4A, OGG" },
                    { modality: "Document", formats: "PDF, DOCX, TXT, MD" },
                  ].map((item) => (
                    <div key={item.modality} className="text-xs">
                      <span className="font-medium text-ink">{item.modality}: </span>
                      <span className="text-ink-muted">{item.formats}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
