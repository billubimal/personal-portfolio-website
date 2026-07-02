"use client";

import { motion } from "framer-motion";
import { BarChart3, BrainCircuit, LineChart, Sparkles, Users } from "lucide-react";

export function HeroVisual() {
  return (
    <motion.div
      className="glass relative mx-auto aspect-square w-full max-w-lg overflow-hidden rounded-lg p-6"
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(0,229,255,.2),transparent_38%)]" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-brand/45"
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-brand/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
      />
      <div className="relative z-10 flex h-full flex-col justify-between">
        <div className="flex items-center justify-between">
          <Metric icon={Users} label="Qualified Leads" value="+38%" />
          <Metric icon={LineChart} label="Revenue Lift" value="2.4x" />
        </div>
        <div className="mx-auto flex h-36 w-36 items-center justify-center rounded-full bg-cyan-brand text-black shadow-glow">
          <BrainCircuit className="h-16 w-16" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Sparkles, label: "AI" },
            { icon: BarChart3, label: "SEO" },
            { icon: LineChart, label: "Growth" }
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-white/10 bg-white/7 p-3 text-center">
              <item.icon className="mx-auto h-5 w-5 text-green-brand" />
              <p className="mt-2 text-xs font-medium text-zinc-300">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function Metric({ icon: Icon, label, value }: { icon: typeof Users; label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/30 p-4 backdrop-blur">
      <Icon className="h-4 w-4 text-cyan-brand" />
      <p className="mt-2 text-xs text-zinc-500">{label}</p>
      <p className="text-lg font-semibold text-white">{value}</p>
    </div>
  );
}
