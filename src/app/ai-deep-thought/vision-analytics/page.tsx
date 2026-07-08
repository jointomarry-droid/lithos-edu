"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Eye,
  Camera,
  Users,
  CheckCircle,
  Clock,
  AlertTriangle,
  Upload,
  Play,
  Pause,
  Settings,
  Download,
  RefreshCw,
  Brain,
  Zap,
  Activity,
  BarChart3,
  TrendingUp,
  Shield,
  Scan,
  UserCheck,
  UserX,
} from "lucide-react";

const cameraFeeds = [
  { id: 1, name: "Main Hall", location: "Building A - Entrance", status: "online", students: 12, teachers: 2, lastScan: "30s ago", attendance: 96 },
  { id: 2, name: "Cafeteria", location: "Building B - Ground Floor", status: "online", students: 45, teachers: 3, lastScan: "45s ago", attendance: 0 },
  { id: 3, name: "Library", location: "Building C - 2nd Floor", status: "online", students: 18, teachers: 1, lastScan: "1m ago", attendance: 0 },
  { id: 4, name: "Playground", location: "Outdoor Area", status: "online", students: 67, teachers: 4, lastScan: "2m ago", attendance: 0 },
  { id: 5, name: "Lab - Chemistry", location: "Building A - 3rd Floor", status: "offline", students: 0, teachers: 0, lastScan: "N/A", attendance: 0 },
  { id: 6, name: "Auditorium", location: "Building D - Ground Floor", status: "online", students: 234, teachers: 8, lastScan: "15s ago", attendance: 0 },
];

const analytics = [
  { label: "Students Detected Today", value: "2,847", change: "+12%", icon: Users, color: "bg-report-blue/10 text-report-blue" },
  { label: "Face Recognition Accuracy", value: "99.2%", change: "+0.3%", icon: Scan, color: "bg-semantic-success/10 text-semantic-success" },
  { label: "Avg Class Occupancy", value: "82%", change: "+5%", icon: BarChart3, color: "bg-fin-orange/10 text-fin-orange" },
  { label: "Safety Alerts", value: "2", change: "-3", icon: Shield, color: "bg-semantic-error/10 text-semantic-error" },
];

const safetyAlerts = [
  { time: "10:23 AM", camera: "Main Hall", type: "Unrecognized Face", severity: "high", status: "resolved", details: "Visitor badge scan completed" },
  { time: "09:45 AM", camera: "Playground", type: "Crowd Density", severity: "medium", status: "monitoring", details: "Student density above threshold" },
  { time: "08:12 AM", camera: "Main Hall", type: "Unauthorized Access", severity: "low", status: "resolved", details: "Student attempted to enter restricted area" },
];

export default function VisionAnalyticsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedCamera, setSelectedCamera] = useState<number | null>(1);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/vision-analytics" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Vision Analytics"
          subtitle="Computer vision for classroom monitoring and safety"
          actions={
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-[10px] text-semantic-success">
                <div className="w-1.5 h-1.5 rounded-full bg-semantic-success animate-pulse" />
                5 cameras online
              </span>
              <button className="flex items-center gap-1.5 px-3 py-1.5 bg-canvas border border-hairline rounded-lg text-xs text-ink-muted">
                <Settings className="h-3.5 w-3.5" />
                Configure
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {analytics.map((stat) => (
              <div key={stat.label} className="bg-surface rounded-xl p-4 border border-hairline">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-ink-muted">{stat.label}</div>
                    <div className="text-lg font-medium text-ink">{stat.value}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Camera grid */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 gap-4 mb-4">
                {cameraFeeds.filter(c => c.status === "online").slice(0, 4).map((camera) => (
                  <div
                    key={camera.id}
                    onClick={() => setSelectedCamera(camera.id)}
                    className={`bg-surface rounded-xl border overflow-hidden cursor-pointer transition-all ${
                      selectedCamera === camera.id ? "border-fin-orange ring-2 ring-fin-orange/20" : "border-hairline hover:border-ink/10"
                    }`}
                  >
                    {/* Fake camera feed */}
                    <div className="relative bg-ink/90 h-32 flex items-center justify-center">
                      <div className="absolute inset-0 opacity-20">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-6 h-6 border border-semantic-success/50 rounded-full"
                            style={{
                              left: `${20 + i * 15}%`,
                              top: `${30 + (i % 3) * 20}%`,
                            }}
                          />
                        ))}
                      </div>
                      <Camera className="h-8 w-8 text-white/30" />
                      <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 bg-semantic-success/80 rounded text-[9px] text-white font-medium">
                        <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                        LIVE
                      </div>
                      <div className="absolute top-2 right-2 px-2 py-0.5 bg-ink/60 rounded text-[9px] text-white">
                        {camera.students} detected
                      </div>
                    </div>
                    <div className="p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-xs font-medium text-ink">{camera.name}</div>
                          <div className="text-[10px] text-ink-muted">{camera.location}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-medium text-ink">{camera.students + camera.teachers}</div>
                          <div className="text-[10px] text-ink-muted">people</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Selected camera details */}
              {selectedCamera && (
                <div className="bg-surface rounded-xl border border-hairline p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium text-ink">
                      {cameraFeeds.find((c) => c.id === selectedCamera)?.name} - Analytics
                    </h3>
                    <span className="text-xs text-ink-muted">
                      Last scan: {cameraFeeds.find((c) => c.id === selectedCamera)?.lastScan}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-canvas rounded-lg p-3 text-center">
                      <UserCheck className="h-5 w-5 text-semantic-success mx-auto mb-1" />
                      <div className="text-lg font-medium text-ink">{cameraFeeds.find((c) => c.id === selectedCamera)?.students}</div>
                      <div className="text-[10px] text-ink-muted">Students</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-3 text-center">
                      <Users className="h-5 w-5 text-report-blue mx-auto mb-1" />
                      <div className="text-lg font-medium text-ink">{cameraFeeds.find((c) => c.id === selectedCamera)?.teachers}</div>
                      <div className="text-[10px] text-ink-muted">Teachers</div>
                    </div>
                    <div className="bg-canvas rounded-lg p-3 text-center">
                      <Activity className="h-5 w-5 text-fin-orange mx-auto mb-1" />
                      <div className="text-lg font-medium text-ink">Normal</div>
                      <div className="text-[10px] text-ink-muted">Activity Level</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Safety alerts */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium text-ink">Safety Alerts</h3>
                  <span className="text-xs text-semantic-error font-medium">2 Active</span>
                </div>
                <div className="space-y-3">
                  {safetyAlerts.map((alert, i) => (
                    <div key={i} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink">{alert.type}</span>
                        <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                          alert.severity === "high" ? "bg-semantic-error/10 text-semantic-error" :
                          alert.severity === "medium" ? "bg-fin-orange/10 text-fin-orange" :
                          "bg-report-blue/10 text-report-blue"
                        }`}>
                          {alert.severity}
                        </span>
                      </div>
                      <p className="text-[10px] text-ink-muted">{alert.details}</p>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-ink-tertiary">
                        <span>{alert.camera}</span>
                        <span>&middot;</span>
                        <span>{alert.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Occupancy chart */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Room Occupancy</h3>
                <div className="space-y-3">
                  {cameraFeeds.filter(c => c.status === "online").map((cam) => (
                    <div key={cam.id}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-ink-muted">{cam.name}</span>
                        <span className="text-xs font-medium text-ink">{cam.students}</span>
                      </div>
                      <div className="w-full h-1.5 bg-canvas rounded-full">
                        <div
                          className="h-full bg-fin-orange rounded-full transition-all"
                          style={{ width: `${Math.min((cam.students / 100) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Face recognition stats */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Face Recognition</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-canvas rounded-lg p-3 text-center">
                    <div className="text-lg font-medium text-semantic-success">99.2%</div>
                    <div className="text-[10px] text-ink-muted">Accuracy</div>
                  </div>
                  <div className="bg-canvas rounded-lg p-3 text-center">
                    <div className="text-lg font-medium text-ink">2,847</div>
                    <div className="text-[10px] text-ink-muted">Registered</div>
                  </div>
                  <div className="bg-canvas rounded-lg p-3 text-center">
                    <div className="text-lg font-medium text-fin-orange">0.3s</div>
                    <div className="text-[10px] text-ink-muted">Avg Speed</div>
                  </div>
                  <div className="bg-canvas rounded-lg p-3 text-center">
                    <div className="text-lg font-medium text-ink">12</div>
                    <div className="text-[10px] text-ink-muted">New Today</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
