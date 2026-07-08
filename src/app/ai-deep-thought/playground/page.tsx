"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Play,
  RotateCcw,
  Copy,
  Download,
  Sparkles,
  Clock,
  Zap,
  DollarSign,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Plus,
  Trash2,
  BarChart3,
  ToggleLeft,
  ToggleRight,
} from "lucide-react";

const models = [
  { id: "gpt-4o", provider: "OpenAI", name: "GPT-4o", maxTokens: 128000, costPer1k: "$0.005", speed: "fast", color: "bg-semantic-success/10 text-semantic-success" },
  { id: "gpt-4o-mini", provider: "OpenAI", name: "GPT-4o Mini", maxTokens: 128000, costPer1k: "$0.00015", speed: "very-fast", color: "bg-semantic-success/10 text-semantic-success" },
  { id: "claude-3.5-sonnet", provider: "Anthropic", name: "Claude 3.5 Sonnet", maxTokens: 200000, costPer1k: "$0.003", speed: "fast", color: "bg-report-blue/10 text-report-blue" },
  { id: "claude-3-haiku", provider: "Anthropic", name: "Claude 3 Haiku", maxTokens: 200000, costPer1k: "$0.00025", speed: "very-fast", color: "bg-report-blue/10 text-report-blue" },
  { id: "gemini-pro", provider: "Google", name: "Gemini Pro", maxTokens: 32000, costPer1k: "$0.0005", speed: "fast", color: "bg-report-green/10 text-report-green" },
  { id: "llama-3-70b", provider: "Groq", name: "Llama 3 70B", maxTokens: 8000, costPer1k: "$0.0005", speed: "ultra-fast", color: "bg-purple-500/10 text-purple-500" },
  { id: "mistral-large", provider: "Mistral", name: "Mistral Large", maxTokens: 32000, costPer1k: "$0.002", speed: "fast", color: "bg-fin-orange/10 text-fin-orange" },
];

const presetPrompts = [
  { label: "Generate Report Card", prompt: "Write a personalized report card comment for a Grade 10 student who improved from B to A in Mathematics this quarter." },
  { label: "Parent Email Draft", prompt: "Draft a professional email to parents about an upcoming parent-teacher conference, highlighting the importance of attendance." },
  { label: "Lesson Plan", prompt: "Create a 45-minute lesson plan for Grade 9 Biology on the topic of cell division (mitosis)." },
  { label: "Quiz Questions", prompt: "Generate 10 multiple choice questions for Grade 11 Physics on Newton's Laws of Motion." },
];

interface ComparisonSlot {
  id: string;
  modelId: string;
  prompt: string;
  response: string;
  loading: boolean;
  tokens: number;
  latency: number;
  cost: number;
}

export default function PlaygroundPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [slots, setSlots] = useState<ComparisonSlot[]>([
    { id: "1", modelId: "gpt-4o", prompt: "", response: "", loading: false, tokens: 0, latency: 0, cost: 0 },
    { id: "2", modelId: "claude-3.5-sonnet", prompt: "", response: "", loading: false, tokens: 0, latency: 0, cost: 0 },
  ]);
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [streaming, setStreaming] = useState(true);

  const updateSlot = (id: string, updates: Partial<ComparisonSlot>) => {
    setSlots((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const addSlot = () => {
    if (slots.length >= 4) return;
    setSlots((prev) => [
      ...prev,
      { id: Date.now().toString(), modelId: "gemini-pro", prompt: "", response: "", loading: false, tokens: 0, latency: 0, cost: 0 },
    ]);
  };

  const removeSlot = (id: string) => {
    if (slots.length <= 2) return;
    setSlots((prev) => prev.filter((s) => s.id !== id));
  };

  const runComparison = () => {
    const commonPrompt = slots[0].prompt;
    if (!commonPrompt) return;

    slots.forEach((slot) => {
      updateSlot(slot.id, { loading: true, response: "", tokens: 0, latency: 0, cost: 0 });

      const model = models.find((m) => m.id === slot.modelId);
      const simulatedLatency = 800 + Math.random() * 2000;
      const simulatedTokens = 150 + Math.floor(Math.random() * 350);

      setTimeout(() => {
        const responses: Record<string, string> = {
          "gpt-4o": `**Report Card Comment - Mathematics (Grade 10)**\n\nEmma has demonstrated exceptional growth in Mathematics this quarter, progressing from a B to an A-. Her understanding of algebraic concepts has deepened significantly, and she consistently applies critical thinking to complex problems.\n\n**Strengths:** Analytical reasoning, consistent homework completion, active class participation.\n\n**Areas for Growth:** Could benefit from exploring advanced topics in calculus preparation.\n\n**Recommendation:** Consider enrollment in the Honors Mathematics track for next semester.`,
          "claude-3.5-sonnet": `**Academic Report - Mathematics, Quarter 4**\n\nStudent: Emma Wilson | Grade: 10-A\n\nThis quarter marks a significant achievement for Emma, who has elevated her performance from a B to an A- in Mathematics. Her dedication to mastering quadratic equations and polynomial functions has been commendable.\n\n**Key Achievements:**\n- Scored 95% on the final algebra assessment\n- Led group problem-solving sessions\n- Completed extra credit on mathematical modeling\n\n**Growth Areas:** Introduction to limits and derivatives preparation.\n\n**Overall Assessment:** Emma is well-positioned for advanced mathematics coursework.`,
          "gemini-pro": `**Quarterly Progress Report - Mathematics**\n\nEmma Wilson has shown remarkable improvement in Mathematics this quarter. Moving from a B to an A- demonstrates not only her commitment to learning but also her growing confidence in mathematical reasoning.\n\nHer performance on assessments improved by 15%, with particular strength in geometry and data analysis. Emma's collaborative spirit in group projects has also been a valuable contribution to the classroom.\n\n**Suggested Next Steps:** Preparation for AP Calculus prerequisites, participation in Math Olympiad.`,
          "llama-3-70b": `**Student Progress Summary**\n\nEmma Wilson (Grade 10-A) has made excellent progress in Mathematics. Her grade improved from B to A- this quarter.\n\nShe shows strong skills in algebra and geometry. Her test scores improved significantly. Emma is a good group participant and helps classmates.\n\n**Recommendation:** She should continue with advanced math next semester.`,
          default: `**Report Card Commentary**\n\nThe student has shown commendable improvement in Mathematics this quarter. Moving from a B to an A- demonstrates dedication and growing mastery of mathematical concepts.\n\nKey strengths include problem-solving abilities, consistent effort, and positive classroom engagement. Areas for continued development include advanced algebraic reasoning.\n\nRecommendation: Encourage participation in math enrichment activities.`,
        };

        updateSlot(slot.id, {
          loading: false,
          response: responses[slot.modelId] || responses.default,
          tokens: simulatedTokens,
          latency: Math.round(simulatedLatency),
          cost: parseFloat(((simulatedTokens / 1000) * parseFloat(model?.costPer1k?.replace("$", "") || "0.003")).toFixed(4)),
        });
      }, simulatedLatency);
    });
  };

  const applyPreset = (preset: typeof presetPrompts[0]) => {
    setActivePreset(preset.label);
    setSlots((prev) => prev.map((s) => ({ ...s, prompt: preset.prompt, response: "", tokens: 0, latency: 0, cost: 0 })));
  };

  const totalCost = slots.reduce((sum, s) => sum + s.cost, 0);
  const avgLatency = slots.filter((s) => s.latency > 0).length
    ? Math.round(slots.filter((s) => s.latency > 0).reduce((sum, s) => sum + s.latency, 0) / slots.filter((s) => s.latency > 0).length)
    : 0;

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/playground" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Model Playground"
          subtitle="Compare AI models side by side with real-time streaming"
          actions={
            <div className="flex items-center gap-2">
              <button
                onClick={() => setStreaming(!streaming)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs font-medium text-ink-muted"
              >
                {streaming ? <ToggleRight className="h-4 w-4 text-fin-orange" /> : <ToggleLeft className="h-4 w-4" />}
                Streaming
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Preset prompts */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-fin-orange" />
              <span className="text-xs font-medium text-ink-muted uppercase tracking-wider">Quick Prompts</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {presetPrompts.map((preset) => (
                <button
                  key={preset.label}
                  onClick={() => applyPreset(preset)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    activePreset === preset.label
                      ? "bg-fin-orange text-white"
                      : "bg-surface border border-hairline text-ink-muted hover:text-ink hover:border-ink/20"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Prompt input */}
          <div className="bg-surface rounded-xl border border-hairline p-4 mb-6">
            <label className="block text-xs font-medium text-ink-muted mb-2">System Prompt (shared across all models)</label>
            <textarea
              value={slots[0]?.prompt || ""}
              onChange={(e) => setSlots((prev) => prev.map((s) => ({ ...s, prompt: e.target.value })))}
              placeholder="Enter your prompt here. This will be sent to all selected models simultaneously..."
              rows={3}
              className="w-full px-4 py-3 bg-canvas border border-hairline rounded-lg text-sm text-ink placeholder:text-ink-tertiary focus:outline-none focus:border-fin-orange/50 transition-colors resize-none mb-3"
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-xs text-ink-muted">
                <span>Tokens: {slots[0]?.prompt?.length ? Math.ceil(slots[0].prompt.length / 4) : 0}</span>
                <span>Models: {slots.length}</span>
                {avgLatency > 0 && <span>Avg Latency: {avgLatency}ms</span>}
                {totalCost > 0 && <span>Total Cost: ${totalCost.toFixed(4)}</span>}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSlots((prev) => prev.map((s) => ({ ...s, response: "", tokens: 0, latency: 0, cost: 0 })))}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted hover:text-ink transition-colors"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Clear
                </button>
                <button
                  onClick={runComparison}
                  disabled={!slots[0]?.prompt || slots.some((s) => s.loading)}
                  className="flex items-center gap-1.5 px-5 py-2 bg-fin-orange hover:bg-fin-orange-dark disabled:opacity-50 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  {slots.some((s) => s.loading) ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Running...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />
                      Run Comparison
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Model comparison slots */}
          <div className={`grid gap-4 ${slots.length === 2 ? "lg:grid-cols-2" : slots.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {slots.map((slot) => {
              const model = models.find((m) => m.id === slot.modelId);
              return (
                <div key={slot.id} className="bg-surface rounded-xl border border-hairline flex flex-col">
                  {/* Model selector */}
                  <div className="px-4 py-3 border-b border-hairline flex items-center justify-between">
                    <select
                      value={slot.modelId}
                      onChange={(e) => updateSlot(slot.id, { modelId: e.target.value, response: "", tokens: 0, latency: 0, cost: 0 })}
                      className="text-sm font-medium text-ink bg-transparent border-none focus:outline-none cursor-pointer"
                    >
                      {models.map((m) => (
                        <option key={m.id} value={m.id}>{m.name}</option>
                      ))}
                    </select>
                    {slots.length > 2 && (
                      <button onClick={() => removeSlot(slot.id)} className="p-1 rounded hover:bg-canvas text-ink-tertiary hover:text-semantic-error">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Model info */}
                  <div className="px-4 py-2 bg-canvas/50 flex items-center gap-3 text-[10px] text-ink-muted">
                    <span>{model?.provider}</span>
                    <span>&middot;</span>
                    <span>{model?.maxTokens?.toLocaleString()} tokens</span>
                    <span>&middot;</span>
                    <span>{model?.costPer1k}/1k</span>
                  </div>

                  {/* Response area */}
                  <div className="flex-1 p-4 min-h-[300px]">
                    {slot.loading ? (
                      <div className="flex flex-col items-center justify-center h-full">
                        <div className="w-8 h-8 border-2 border-fin-orange/30 border-t-fin-orange rounded-full animate-spin mb-3" />
                        <span className="text-xs text-ink-muted">Generating response...</span>
                      </div>
                    ) : slot.response ? (
                      <div className="text-sm text-ink leading-relaxed whitespace-pre-wrap">
                        {slot.response.split("\n").map((line, i) => {
                          if (line.startsWith("**") && line.endsWith("**"))
                            return <p key={i} className="font-semibold mb-2 mt-3">{line.replace(/\*\*/g, "")}</p>;
                          if (line.startsWith("- "))
                            return <li key={i} className="ml-4 mb-1 list-disc text-ink-muted">{line.replace("- ", "")}</li>;
                          if (line.trim() === "") return <br key={i} />;
                          return <p key={i} className="mb-1">{line.replace(/\*\*/g, "")}</p>;
                        })}
                      </div>
                    ) : (
                      <div className="flex items-center justify-center h-full text-xs text-ink-tertiary">
                        Select a prompt and run comparison
                      </div>
                    )}
                  </div>

                  {/* Stats footer */}
                  {slot.latency > 0 && (
                    <div className="px-4 py-2.5 border-t border-hairline flex items-center justify-between text-[10px]">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-ink-muted">
                          <Clock className="h-3 w-3" />
                          {slot.latency}ms
                        </span>
                        <span className="flex items-center gap-1 text-ink-muted">
                          <Zap className="h-3 w-3" />
                          {slot.tokens} tokens
                        </span>
                      </div>
                      <span className="flex items-center gap-1 text-fin-orange font-medium">
                        <DollarSign className="h-3 w-3" />
                        ${slot.cost.toFixed(4)}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}

            {/* Add slot button */}
            {slots.length < 4 && (
              <button
                onClick={addSlot}
                className="bg-surface rounded-xl border border-dashed border-hairline hover:border-fin-orange/50 flex items-center justify-center min-h-[300px] transition-colors"
              >
                <div className="text-center">
                  <Plus className="h-8 w-8 text-ink-tertiary mx-auto mb-2" />
                  <span className="text-xs text-ink-muted">Add Model</span>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
