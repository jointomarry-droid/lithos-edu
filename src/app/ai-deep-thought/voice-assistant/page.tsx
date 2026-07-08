"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Bot,
  User,
  Settings,
  Zap,
  Brain,
  Clock,
  CheckCircle,
  Sparkles,
  Phone,
  PhoneOff,
  Pause,
  Play,
  RotateCcw,
  Download,
  Trash2,
  MessageSquare,
} from "lucide-react";

const voiceCommands = [
  { command: "Show attendance for Grade 10", response: "Grade 10 attendance today is 94.2%. 3 students are absent: Emma Wilson, James Garcia, and Ava Wilson.", time: "1.2s" },
  { command: "Generate parent report for Olivia Brown", response: "Parent report for Olivia Brown has been generated and is ready for review. It includes her Q4 academic performance, attendance record, and teacher comments.", time: "2.8s" },
  { command: "What's the fee collection status?", response: "Fee collection for November is at 87.3%. $156,400 collected out of $179,200 expected. 34 students have outstanding balances.", time: "1.5s" },
  { command: "Send reminder to parents of absent students", response: "Reminders sent to 3 parents via SMS and email. The notification includes the absence details and requests parent acknowledgement.", time: "3.2s" },
  { command: "Schedule meeting with Mr. Chen", response: "Meeting with Mr. Chen scheduled for tomorrow at 2:00 PM in Room 302. Calendar invitations have been sent.", time: "2.1s" },
];

const conversationHistory = [
  { role: "user", text: "What's the attendance rate today?" },
  { role: "assistant", text: "Today's attendance rate is 94.2%. This is 2.1% higher than last week's average. The highest attendance is in Grade 12-A at 98%, while Grade 10-B has the lowest at 89%." },
  { role: "user", text: "Which students are absent?" },
  { role: "assistant", text: "There are 47 students absent today. The breakdown by grade:\n- Grade 9: 12 students\n- Grade 10: 15 students\n- Grade 11: 10 students\n- Grade 12: 10 students\n\nWould you like me to show the list of absent students for a specific grade?" },
  { role: "user", text: "Show Grade 10 absentees" },
  { role: "assistant", text: "Grade 10 has 15 students absent today:\n\n**10-A (5 students):** Emma Wilson (excused), Sophia Lee, Tyler Johnson, Maya Patel, Chris Anderson\n**10-B (6 students):** Olivia Brown (unexcused), James Garcia, Lucas Davis, Ava Wilson, Mia Thomas, Noah Kim\n**10-C (4 students):** Ethan Brown, Lily Chen, Jake Martinez, Zoe Williams" },
];

export default function VoiceAssistantPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [messages, setMessages] = useState(voiceCommands);
  const [activeCommand, setActiveCommand] = useState<number | null>(null);
  const [voiceSettings, setVoiceSettings] = useState({ speed: 1.0, pitch: 1.0, volume: 0.8, wakeWord: "Hey Lithos" });
  const waveRef = useRef<HTMLDivElement>(null);

  const simulateListening = () => {
    setIsListening(true);
    setTranscript("");
    let i = 0;
    const fullText = "Show me the student performance analytics for this quarter";
    const interval = setInterval(() => {
      if (i < fullText.length) {
        setTranscript(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setIsListening(false);
          setTranscript("");
        }, 1000);
      }
    }, 50);
  };

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/voice-assistant" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Voice Assistant"
          subtitle="Hands-free school management with voice commands"
          actions={
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-ink-muted">Wake word: &quot;{voiceSettings.wakeWord}&quot;</span>
              <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted">
                <Settings className="h-4 w-4" />
              </button>
            </div>
          }
        />

        <div className="p-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main voice interface */}
            <div className="lg:col-span-2">
              <div className="bg-surface rounded-xl border border-hairline overflow-hidden">
                {/* Voice visualizer */}
                <div className={`p-12 flex flex-col items-center justify-center transition-colors ${
                  isListening ? "bg-gradient-to-b from-fin-orange/5 to-fin-orange/10" : "bg-canvas/50"
                }`}>
                  {/* Waveform */}
                  <div ref={waveRef} className="flex items-center gap-1 h-20 mb-8">
                    {Array.from({ length: 32 }).map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{
                          height: isListening
                            ? [8, 20 + Math.random() * 60, 8]
                            : isSpeaking
                            ? [8, 15 + Math.random() * 40, 8]
                            : 8,
                        }}
                        transition={{
                          duration: 0.4 + Math.random() * 0.3,
                          repeat: Infinity,
                          repeatType: "reverse",
                          delay: i * 0.03,
                        }}
                        className={`w-1.5 rounded-full ${
                          isListening ? "bg-fin-orange" : isSpeaking ? "bg-report-blue" : "bg-ink-tertiary/30"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Status */}
                  <div className="text-center mb-6">
                    {isListening ? (
                      <div>
                        <div className="text-lg font-medium text-fin-orange mb-2">Listening...</div>
                        {transcript && (
                          <div className="text-sm text-ink italic">&quot;{transcript}&quot;</div>
                        )}
                      </div>
                    ) : isSpeaking ? (
                      <div className="text-lg font-medium text-report-blue mb-2">Speaking...</div>
                    ) : (
                      <div>
                        <div className="text-lg font-medium text-ink mb-2">Ready for voice commands</div>
                        <div className="text-sm text-ink-muted">Say &quot;{voiceSettings.wakeWord}&quot; or click the microphone</div>
                      </div>
                    )}
                  </div>

                  {/* Controls */}
                  <div className="flex items-center gap-4">
                    <button className="p-3 rounded-full bg-canvas border border-hairline text-ink-muted hover:text-ink transition-colors">
                      <RotateCcw className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => {
                        if (isListening) {
                          setIsListening(false);
                        } else {
                          simulateListening();
                        }
                      }}
                      className={`p-5 rounded-full transition-all ${
                        isListening
                          ? "bg-fin-orange text-white shadow-lg shadow-fin-orange/30 animate-pulse-glow"
                          : "bg-ink text-white hover:bg-ink/90"
                      }`}
                    >
                      {isListening ? <MicOff className="h-8 w-8" /> : <Mic className="h-8 w-8" />}
                    </button>
                    <button className="p-3 rounded-full bg-canvas border border-hairline text-ink-muted hover:text-ink transition-colors">
                      {isSpeaking ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                    </button>
                  </div>
                </div>

                {/* Conversation */}
                <div className="p-5 border-t border-hairline max-h-[400px] overflow-y-auto">
                  <div className="space-y-4">
                    {conversationHistory.map((msg, i) => (
                      <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                        {msg.role === "assistant" && (
                          <div className="w-8 h-8 rounded-lg bg-fin-orange flex items-center justify-center flex-shrink-0">
                            <Bot className="h-4 w-4 text-white" />
                          </div>
                        )}
                        <div className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                          msg.role === "user"
                            ? "bg-ink text-white"
                            : "bg-canvas border border-hairline text-ink"
                        }`}>
                          <pre className="whitespace-pre-wrap font-sans">{msg.text}</pre>
                        </div>
                        {msg.role === "user" && (
                          <div className="w-8 h-8 rounded-lg bg-ink flex items-center justify-center flex-shrink-0">
                            <User className="h-4 w-4 text-white" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Voice commands */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center gap-2 mb-4">
                  <Zap className="h-4 w-4 text-fin-orange" />
                  <h3 className="font-medium text-ink">Quick Commands</h3>
                </div>
                <div className="space-y-2">
                  {voiceCommands.map((cmd, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveCommand(activeCommand === i ? null : i)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        activeCommand === i ? "bg-fin-orange/10 border border-fin-orange/30" : "bg-canvas hover:bg-surface-2 border border-transparent"
                      }`}
                    >
                      <div className="text-xs font-medium text-ink">{cmd.command}</div>
                      {activeCommand === i && (
                        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="mt-2 pt-2 border-t border-hairline">
                          <p className="text-xs text-ink-muted leading-relaxed">{cmd.response}</p>
                          <div className="flex items-center gap-1 mt-2 text-[10px] text-ink-tertiary">
                            <Clock className="h-3 w-3" />
                            Response time: {cmd.time}
                          </div>
                        </motion.div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Voice settings */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Voice Settings</h3>
                <div className="space-y-4">
                  {[
                    { label: "Speed", value: voiceSettings.speed, min: 0.5, max: 2.0, key: "speed" },
                    { label: "Pitch", value: voiceSettings.pitch, min: 0.5, max: 2.0, key: "pitch" },
                    { label: "Volume", value: voiceSettings.volume, min: 0, max: 1.0, key: "volume" },
                  ].map((setting) => (
                    <div key={setting.key}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">{setting.label}</span>
                        <span className="text-xs font-medium text-ink">{setting.value}</span>
                      </div>
                      <input
                        type="range"
                        min={setting.min}
                        max={setting.max}
                        step={0.1}
                        value={setting.value}
                        onChange={(e) => setVoiceSettings((prev) => ({ ...prev, [setting.key]: parseFloat(e.target.value) }))}
                        className="w-full h-1.5 bg-canvas rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-fin-orange [&::-webkit-slider-thumb]:rounded-full"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="text-xs text-ink-muted block mb-1">Wake Word</label>
                    <input
                      type="text"
                      value={voiceSettings.wakeWord}
                      onChange={(e) => setVoiceSettings((prev) => ({ ...prev, wakeWord: e.target.value }))}
                      className="w-full px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink focus:outline-none focus:border-fin-orange/50"
                    />
                  </div>
                </div>
              </div>

              {/* Recent voice logs */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Recent Commands</h3>
                <div className="space-y-2">
                  {[
                    { cmd: "Show attendance", time: "2 min ago", status: "success" },
                    { cmd: "Generate report", time: "15 min ago", status: "success" },
                    { cmd: "Fee status", time: "1 hour ago", status: "success" },
                    { cmd: "Send reminders", time: "2 hours ago", status: "success" },
                  ].map((log, i) => (
                    <div key={i} className="flex items-center justify-between p-2 bg-canvas rounded-lg">
                      <span className="text-xs text-ink">{log.cmd}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] text-ink-muted">{log.time}</span>
                        <CheckCircle className="h-3 w-3 text-semantic-success" />
                      </div>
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
