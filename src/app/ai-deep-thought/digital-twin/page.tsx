"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  DashboardSidebar,
  DashboardHeader,
} from "@/components/layout/DashboardSidebar";
import {
  Radar,
  Users,
  Thermometer,
  Wifi,
  Zap,
  Shield,
  Activity,
  Clock,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Eye,
  Settings,
  Download,
  BarChart3,
  TrendingUp,
  Building,
  Bus,
  BookOpen,
} from "lucide-react";

const buildingData = [
  { id: "A", name: "Building A", floors: 4, rooms: 24, occupancy: 87, temperature: 72, energy: 340, status: "normal", sensors: 48 },
  { id: "B", name: "Building B", floors: 3, rooms: 18, occupancy: 92, temperature: 74, energy: 280, status: "normal", sensors: 36 },
  { id: "C", name: "Building C", floors: 3, rooms: 16, occupancy: 78, temperature: 71, energy: 220, status: "normal", sensors: 32 },
  { id: "D", name: "Building D", floors: 2, rooms: 8, occupancy: 95, temperature: 76, energy: 180, status: "warning", sensors: 16 },
];

const systems = [
  { name: "HVAC", status: "operational", health: 98, icon: Thermometer },
  { name: "Security", status: "operational", health: 100, icon: Shield },
  { name: "Power", status: "operational", health: 99, icon: Zap },
  { name: "Network", status: "degraded", health: 87, icon: Wifi },
  { name: "Fire Safety", status: "operational", health: 100, icon: AlertTriangle },
  { name: "Elevator", status: "maintenance", health: 0, icon: Building },
];

const liveMetrics = [
  { label: "Total Occupancy", value: "1,247", max: 3000, unit: "people", icon: Users, color: "text-report-blue" },
  { label: "Energy Usage", value: "1,020", max: 2000, unit: "kWh", icon: Zap, color: "text-fin-orange" },
  { label: "Avg Temperature", value: "73.2", max: 100, unit: "°F", icon: Thermometer, color: "text-semantic-success" },
  { label: "Network Speed", value: "847", max: 1000, unit: "Mbps", icon: Wifi, color: "text-report-green" },
  { label: "Active Cameras", value: "24", max: 30, unit: "cameras", icon: Eye, color: "text-purple-500" },
  { label: "Bus Routes Active", value: "8", max: 12, unit: "routes", icon: Bus, color: "text-report-cyan" },
];

export default function DigitalTwinPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedBuilding, setSelectedBuilding] = useState<string | null>("A");
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-canvas flex">
      <DashboardSidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} activePath="/ai-deep-thought/digital-twin" />

      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "ml-64" : "ml-[72px]"}`}>
        <DashboardHeader
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          title="AI Digital Twin"
          subtitle="Real-time 3D digital twin of your school campus"
          actions={
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-semantic-success/10 text-semantic-success rounded-lg text-xs font-medium">
                <div className="w-1.5 h-1.5 rounded-full bg-semantic-success animate-pulse" />
                Live Sync
              </div>
              <span className="text-xs text-ink-muted font-mono">{time.toLocaleTimeString()}</span>
              <button className="p-2 rounded-lg hover:bg-canvas text-ink-muted">
                <Settings className="h-4 w-4" />
              </button>
            </div>
          }
        />

        <div className="p-6">
          {/* Live metrics */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
            {liveMetrics.map((metric) => {
              const numericValue = parseFloat(metric.value);
              const percentage = (numericValue / metric.max) * 100;
              return (
                <div key={metric.label} className="bg-surface rounded-xl p-4 border border-hairline">
                  <metric.icon className={`h-5 w-5 ${metric.color} mb-2`} />
                  <div className="text-xl font-medium text-ink">{metric.value}</div>
                  <div className="text-[10px] text-ink-muted mb-2">{metric.unit}</div>
                  <div className="w-full h-1.5 bg-canvas rounded-full">
                    <div className="h-full bg-fin-orange rounded-full" style={{ width: `${percentage}%` }} />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* 3D Campus view (simplified) */}
            <div className="lg:col-span-2">
              <div className="bg-surface rounded-xl border border-hairline overflow-hidden">
                <div className="p-4 border-b border-hairline flex items-center justify-between">
                  <h3 className="font-medium text-ink">Campus Map</h3>
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-md hover:bg-canvas text-ink-muted"><Eye className="h-4 w-4" /></button>
                    <button className="p-1.5 rounded-md hover:bg-canvas text-ink-muted"><Download className="h-4 w-4" /></button>
                  </div>
                </div>
                <div className="relative bg-canvas/50 p-8" style={{ height: "450px" }}>
                  {/* Simplified campus visualization */}
                  <div className="absolute inset-8 grid grid-cols-2 grid-rows-2 gap-6">
                    {buildingData.map((building) => (
                      <motion.div
                        key={building.id}
                        whileHover={{ scale: 1.03 }}
                        onClick={() => setSelectedBuilding(building.id)}
                        className={`relative rounded-xl border-2 p-4 cursor-pointer transition-all ${
                          selectedBuilding === building.id
                            ? "border-fin-orange bg-fin-orange/5 shadow-lg shadow-fin-orange/10"
                            : building.status === "warning"
                            ? "border-fin-orange/50 bg-fin-orange/5"
                            : "border-hairline bg-surface hover:border-ink/20"
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-ink">{building.name}</span>
                          <div className={`w-2 h-2 rounded-full ${
                            building.status === "normal" ? "bg-semantic-success" : "bg-fin-orange"
                          }`} />
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div>
                            <div className="text-lg font-medium text-ink">{building.occupancy}%</div>
                            <div className="text-[10px] text-ink-muted">Occupancy</div>
                          </div>
                          <div>
                            <div className="text-lg font-medium text-ink">{building.temperature}°</div>
                            <div className="text-[10px] text-ink-muted">Temp</div>
                          </div>
                          <div>
                            <div className="text-lg font-medium text-fin-orange">{building.energy}</div>
                            <div className="text-[10px] text-ink-muted">kWh</div>
                          </div>
                        </div>
                        <div className="mt-2 flex items-center gap-1 text-[10px] text-ink-muted">
                          <span>{building.floors} floors</span>
                          <span>&middot;</span>
                          <span>{building.rooms} rooms</span>
                          <span>&middot;</span>
                          <span>{building.sensors} sensors</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* Compass */}
                  <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-surface border border-hairline flex items-center justify-center">
                    <div className="text-[10px] font-medium text-ink">N</div>
                  </div>

                  {/* Scale */}
                  <div className="absolute bottom-4 right-4 flex items-center gap-2">
                    <div className="w-16 h-1 bg-ink rounded-full" />
                    <span className="text-[10px] text-ink-muted">50m</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right sidebar */}
            <div className="space-y-6">
              {/* Building systems */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Building Systems</h3>
                <div className="space-y-3">
                  {systems.map((sys) => (
                    <div key={sys.name} className="flex items-center justify-between p-3 bg-canvas rounded-lg">
                      <div className="flex items-center gap-2">
                        <sys.icon className="h-4 w-4 text-ink-muted" />
                        <span className="text-xs font-medium text-ink">{sys.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {sys.health > 0 && <span className="text-xs text-ink-muted">{sys.health}%</span>}
                        <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                          sys.status === "operational" ? "bg-semantic-success/10 text-semantic-success" :
                          sys.status === "degraded" ? "bg-fin-orange/10 text-fin-orange" :
                          "bg-ink-tertiary/10 text-ink-tertiary"
                        }`}>
                          {sys.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Alerts */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">Active Alerts</h3>
                <div className="space-y-2">
                  {[
                    { msg: "Network speed degraded in Building C", severity: "medium", time: "5 min ago" },
                    { msg: "Elevator B2 under maintenance", severity: "low", time: "2 hours ago" },
                    { msg: "HVAC filter replacement due", severity: "low", time: "1 day ago" },
                  ].map((alert, i) => (
                    <div key={i} className="p-3 bg-canvas rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className={`h-3 w-3 ${
                          alert.severity === "medium" ? "text-fin-orange" : "text-ink-tertiary"
                        }`} />
                        <span className="text-xs font-medium text-ink">{alert.msg}</span>
                      </div>
                      <span className="text-[10px] text-ink-muted">{alert.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sensor count */}
              <div className="bg-surface rounded-xl border border-hairline p-5">
                <h3 className="font-medium text-ink mb-4">IoT Sensors</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-canvas rounded-lg p-3 text-center">
                    <div className="text-lg font-medium text-ink">132</div>
                    <div className="text-[10px] text-ink-muted">Active</div>
                  </div>
                  <div className="bg-canvas rounded-lg p-3 text-center">
                    <div className="text-lg font-medium text-semantic-success">99.2%</div>
                    <div className="text-[10px] text-ink-muted">Uptime</div>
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
