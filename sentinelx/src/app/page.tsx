"use client";

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import { useSentinelStore } from '@/store/useSentinelStore';
import { useSimulation } from '@/hooks/useSimulation';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  ShieldAlert, Activity, CheckCircle, Network, Cpu, ShieldCheck,
  PlayCircle, Fingerprint, MapPin, Smartphone, Clock, Database,
  Search, X, FileText, Lock, Zap, Target, AlertTriangle, Crosshair, ArrowDown
} from 'lucide-react';

const GlassCard = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <Card className={`bg-slate-950/60 backdrop-blur-xl border border-slate-700/50 shadow-2xl relative overflow-hidden ${className}`}>
    {children}
  </Card>
);

export default function CyberDNADashboard() {
  const {
    executiveMetrics, currentRiskScore, threatLevel, verdict, rootCause,
    digitalTwin, currentSession, timeline, predictions, investigation,
    autoResponseExecuted, openInvestigation, closeInvestigation
  } = useSentinelStore();

  const { simulateExecutiveDemo } = useSimulation();

  const printRef = useRef<HTMLDivElement>(null);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    const element = printRef.current;
    if (!element) return;
    setIsExporting(true);
    try {
      const imgData = await toPng(element, { backgroundColor: '#020617', pixelRatio: 2 });
      const pdf = new jsPDF('l', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (element.offsetHeight * pdfWidth) / element.offsetWidth;
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`CyberDNA_CASE_${investigation.caseId || '001'}.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF', error);
    }
    setIsExporting(false);
  };

  const threatColor = threatLevel === 'CRITICAL' ? 'text-rose-500' :
    threatLevel === 'HIGH' ? 'text-orange-500' :
      threatLevel === 'MEDIUM' ? 'text-amber-400' : 'text-emerald-400';

  const threatBgColor = threatLevel === 'CRITICAL' ? 'bg-rose-500/20 border-rose-500/50 shadow-[0_0_15px_rgba(244,63,94,0.4)]' :
    threatLevel === 'HIGH' ? 'bg-orange-500/20 border-orange-500/50' :
      threatLevel === 'MEDIUM' ? 'bg-amber-500/20 border-amber-500/50' : 'bg-emerald-500/20 border-emerald-500/50 shadow-[0_0_15px_rgba(16,185,129,0.2)]';

  const formatCurrency = (val: number) => `₹${val.toLocaleString()}`;

  const executeInvestigation = () => {
    openInvestigation({
      caseId: 'CYB-2026-001',
      attackType: 'Account Takeover',
      fraudProbability: 98.4,
      rootCause: 'Credential Compromise',
      confidenceScore: 98.7,
      lossPrevented: 6191,
      affectedAssets: ['Bank Account', 'UPI Account'],
      actionsTaken: ['Account Frozen', 'Beneficiary Blocked', 'User Alerted'],
      finalStatus: 'Threat Neutralized'
    });
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 p-4 md:p-8 font-sans bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#020617] to-[#020617]">

      {/* HEADER */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 border-b border-white/5 pb-6">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-0 bg-purple-600 blur-xl opacity-40"></div>
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-2xl relative z-10 border border-white/20">
              <Network size={36} className="text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-teal-300 tracking-tight">
              CYBERDNA AI
            </h1>
            <p className="text-sm font-semibold tracking-[0.2em] text-slate-400 mt-1 uppercase">Behavioral Intelligence & Fraud Prevention Platform</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="text-right hidden lg:block">
            <p className="text-[10px] text-slate-500 uppercase tracking-widest">System Status</p>
            <p className="text-emerald-400 font-mono text-sm font-bold flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              QUANTUM-READY SECURITY ONLINE
            </p>
          </div>
          <Button
            onClick={simulateExecutiveDemo}
            className="bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-400/50 shadow-[0_0_20px_rgba(79,70,229,0.5)] rounded-full px-8 py-6 text-sm font-bold uppercase tracking-wider transition-all hover:scale-105"
          >
            <PlayCircle size={20} className="mr-2" />
            Run Executive Demo
          </Button>
        </div>
      </header>

      {/* MODULE 8: EXECUTIVE DASHBOARD */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {[
          { label: "Threats Prevented Today", value: executiveMetrics.threatsPrevented, color: "text-blue-400" },
          { label: "Fraud Attempts Detected", value: executiveMetrics.fraudAttempts, color: "text-rose-400" },
          { label: "Accounts Protected", value: executiveMetrics.accountsProtected.toLocaleString(), color: "text-emerald-400" },
          { label: "Money Saved", value: formatCurrency(executiveMetrics.moneySaved).replace('124,000,000', '12.4 Crore'), color: "text-teal-400" },
          { label: "Avg Detection Time", value: `${executiveMetrics.avgDetectionTime}s`, color: "text-purple-400" },
          { label: "AI Accuracy", value: `${executiveMetrics.aiAccuracy}%`, color: "text-indigo-400" }
        ].map((stat, i) => (
          <GlassCard key={i} className="p-4 text-center">
            <p className="text-[10px] uppercase tracking-wider text-slate-400 mb-2">{stat.label}</p>
            <p className={`text-2xl font-black ${stat.color} drop-shadow-md`}>{stat.value}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">

        {/* MODULE 1: AI REASONING ENGINE */}
        <div className="xl:col-span-4 flex flex-col gap-8">
          <GlassCard className="flex-1 border-rose-500/20 bg-gradient-to-b from-slate-950 to-rose-950/10">
            <CardHeader className="border-b border-white/5 pb-4">
              <CardTitle className="text-rose-400 flex items-center gap-2 text-sm uppercase tracking-widest">
                <Cpu size={18} /> AI Reasoning Engine
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-6">

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Risk Classification</p>
                  <div className={`px-4 py-1.5 rounded-full font-black text-sm uppercase tracking-widest inline-flex items-center gap-2 ${threatBgColor} ${threatColor}`}>
                    {threatLevel === 'CRITICAL' && <AlertTriangle size={16} />}
                    {threatLevel}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">Fraud Probability</p>
                  <p className={`text-4xl font-black ${threatColor}`}>{currentRiskScore > 10 ? currentRiskScore.toFixed(1) : currentRiskScore}%</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-2 flex justify-between">
                  <span>Confidence Score</span>
                  <span className="text-blue-400 font-bold">98.7%</span>
                </p>
                <Progress value={98.7} className="h-1.5 bg-slate-800" indicatorClassName="bg-blue-500" />
              </div>

              <div className="bg-slate-900/80 rounded-xl p-4 border border-rose-500/20">
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-2">Verdict</p>
                <p className={`font-bold ${threatColor}`}>{verdict}</p>

                <p className="text-xs text-slate-400 uppercase tracking-widest mt-4 mb-2">Root Cause</p>
                <p className="text-slate-200 text-sm">{rootCause}</p>
              </div>

              <div>
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-3">Detected Indicators</p>
                <div className="space-y-2">
                  <AnimatePresence>
                    {timeline.filter(t => t.isAnomaly).slice(-5).map((t, i) => (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        key={t.id}
                        className="flex items-start gap-2 text-sm"
                      >
                        <Target size={14} className="text-rose-500 mt-0.5 shrink-0" />
                        <span className="text-slate-300">{t.description}</span>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              {threatLevel === 'CRITICAL' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-2">
                  <Button
                    onClick={executeInvestigation}
                    className="w-full bg-rose-600 hover:bg-rose-700 text-white shadow-[0_0_15px_rgba(225,29,72,0.4)]"
                  >
                    Generate AI Investigation Report
                  </Button>
                </motion.div>
              )}

            </CardContent>
          </GlassCard>
        </div>

        {/* MODULE 2: DIGITAL TWIN ENGINE */}
        <div className="xl:col-span-8 flex flex-col gap-8">
          <GlassCard className="flex-1 border-blue-500/20 relative">
            <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
              <Fingerprint size={200} />
            </div>
            <CardHeader className="border-b border-white/5 pb-4">
              <CardTitle className="text-blue-400 flex justify-between items-center text-sm uppercase tracking-widest">
                <span className="flex items-center gap-2"><Fingerprint size={18} /> Digital Twin Engine</span>
                {currentSession.deviationScore > 50 && (
                  <span className="text-rose-500 flex items-center gap-2 bg-rose-500/10 px-3 py-1 rounded-full text-xs animate-pulse border border-rose-500/20">
                    <Crosshair size={14} /> DEVIATION DETECTED
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="grid grid-cols-2 divide-x divide-white/5 bg-slate-900/30">
                {/* Expected */}
                <div className="p-8">
                  <h3 className="text-lg font-bold text-slate-300 mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
                    <CheckCircle size={18} className="text-emerald-500" /> Expected User Profile
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><MapPin size={12} /> Location</p>
                      <p className="text-emerald-300 font-medium">{digitalTwin.location}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><Smartphone size={12} /> Device</p>
                      <p className="text-emerald-300 font-medium">{digitalTwin.device}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><Activity size={12} /> Avg Transaction</p>
                      <p className="text-emerald-300 font-medium">{formatCurrency(digitalTwin.avgTransaction)}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><Clock size={12} /> Avg Login Time</p>
                      <p className="text-emerald-300 font-medium">{digitalTwin.avgLoginTime}</p>
                    </div>
                    <div className="flex gap-8">
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Session Length</p>
                        <p className="text-emerald-300 font-medium">{digitalTwin.sessionLength}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Typing Speed</p>
                        <p className="text-emerald-300 font-medium">{digitalTwin.typingSpeed} WPM</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Current */}
                <div className="p-8 relative">
                  <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2 border-b border-white/10 pb-4">
                    <Activity size={18} className={currentSession.deviationScore > 50 ? "text-rose-500 animate-pulse" : "text-blue-400"} /> Current Session
                  </h3>
                  <div className="space-y-6">
                    <div className={currentSession.location !== digitalTwin.location ? 'p-2 -m-2 bg-rose-500/10 rounded border border-rose-500/20' : ''}>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><MapPin size={12} /> Location</p>
                      <p className={`font-medium ${currentSession.location !== digitalTwin.location ? 'text-rose-400' : 'text-blue-300'}`}>{currentSession.location}</p>
                    </div>
                    <div className={currentSession.device !== digitalTwin.device ? 'p-2 -m-2 bg-rose-500/10 rounded border border-rose-500/20' : ''}>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><Smartphone size={12} /> Device</p>
                      <p className={`font-medium ${currentSession.device !== digitalTwin.device ? 'text-rose-400' : 'text-blue-300'}`}>{currentSession.device}</p>
                    </div>
                    <div className={currentSession.transactionTemp > digitalTwin.avgTransaction * 3 ? 'p-2 -m-2 bg-rose-500/10 rounded border border-rose-500/20' : ''}>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><Activity size={12} /> Transaction</p>
                      <p className={`font-medium ${currentSession.transactionTemp > digitalTwin.avgTransaction * 3 ? 'text-rose-400' : 'text-blue-300'}`}>{formatCurrency(currentSession.transactionTemp)}</p>
                    </div>
                    <div className={currentSession.loginTime !== digitalTwin.avgLoginTime ? 'p-2 -m-2 bg-rose-500/10 rounded border border-rose-500/20' : ''}>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1 flex items-center gap-1"><Clock size={12} /> Login Time</p>
                      <p className={`font-medium ${currentSession.loginTime !== digitalTwin.avgLoginTime ? 'text-rose-400' : 'text-blue-300'}`}>{currentSession.loginTime}</p>
                    </div>
                    <div className="flex gap-8">
                      <div className={currentSession.sessionLength !== digitalTwin.sessionLength ? 'p-2 -m-2 bg-rose-500/10 rounded border border-rose-500/20' : ''}>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Session Length</p>
                        <p className={`font-medium ${currentSession.sessionLength !== digitalTwin.sessionLength ? 'text-rose-400' : 'text-blue-300'}`}>{currentSession.sessionLength}</p>
                      </div>
                      <div className={currentSession.typingSpeed > digitalTwin.typingSpeed * 1.5 ? 'p-2 -m-2 bg-rose-500/10 rounded border border-rose-500/20' : ''}>
                        <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Typing Speed</p>
                        <p className={`font-medium ${currentSession.typingSpeed > digitalTwin.typingSpeed * 1.5 ? 'text-rose-400' : 'text-blue-300'}`}>{currentSession.typingSpeed} WPM</p>
                      </div>
                    </div>
                  </div>

                  {/* Status Overlay box */}
                  <div className={`mt-8 p-4 rounded-lg border ${currentSession.deviationScore > 50 ? 'bg-rose-950/40 border-rose-500/50' : 'bg-slate-900 border-slate-700'}`}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-xs uppercase tracking-widest text-slate-400">Deviation Score</span>
                      <span className={`font-bold ${currentSession.deviationScore > 50 ? 'text-rose-500' : 'text-emerald-400'}`}>{currentSession.deviationScore}%</span>
                    </div>
                    <Progress value={currentSession.deviationScore} className="h-2 bg-black" indicatorClassName={currentSession.deviationScore > 50 ? 'bg-rose-500' : 'bg-emerald-500'} />
                    <p className={`text-center mt-3 text-xs font-bold tracking-widest uppercase ${currentSession.deviationScore > 50 ? 'text-rose-500' : 'text-emerald-500'}`}>
                      {currentSession.status}
                    </p>
                  </div>

                </div>
              </div>
            </CardContent>
          </GlassCard>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 mt-8">

        {/* MODULE 4: CORRELATION ENGINE 2.0 */}
        <div className="xl:col-span-4 flex flex-col">
          <GlassCard className="flex-1 border-indigo-500/20 bg-gradient-to-br from-indigo-950/20 to-slate-900">
            <CardHeader className="border-b border-white/5 pb-4">
              <CardTitle className="text-indigo-400 flex items-center gap-2 text-sm uppercase tracking-widest">
                <Network size={18} /> Correlation Engine 2.0
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex flex-col items-center gap-2">
                {[
                  { name: "Telemetry Streams", icon: Activity },
                  { name: "Device Fingerprint Analysis", icon: Fingerprint },
                  { name: "Behavioral DNA Engine", icon: Database },
                  { name: "Transaction Correlation", icon: ArrowDown },
                  { name: "Graph Neural Network", icon: Network },
                  { name: "Threat Intelligence Layer", icon: ShieldAlert },
                  { name: "AI Risk Scoring", icon: Target },
                  { name: "Defense Orchestrator", icon: ShieldCheck, highlight: autoResponseExecuted }
                ].map((step, idx, arr) => (
                  <React.Fragment key={idx}>
                    <motion.div
                      className={`w-full p-2.5 rounded-lg border text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors duration-500 ${step.highlight ? 'bg-rose-600 text-white border-rose-500 shadow-[0_0_15px_rgba(225,29,72,0.6)]' : 'bg-slate-900 border-indigo-500/30 text-indigo-200'}`}
                    >
                      <step.icon size={14} className={step.highlight ? 'text-white' : 'text-indigo-400'} /> {step.name}
                    </motion.div>
                    {idx < arr.length - 1 && (
                      <motion.div
                        initial={{ opacity: 0.2 }}
                        animate={{ opacity: [0.2, 1, 0.2] }}
                        transition={{ duration: 1.5, repeat: Infinity, delay: idx * 0.2 }}
                        className="h-4 w-px bg-indigo-500"
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </CardContent>
          </GlassCard>
        </div>

        {/* MODULE 3: ATTACK RECONSTRUCTION TIMELINE */}
        <div className="xl:col-span-4 flex flex-col">
          <GlassCard className="flex-1 border-slate-700/50">
            <CardHeader className="border-b border-white/5 pb-4">
              <CardTitle className="text-slate-300 flex items-center gap-2 text-sm uppercase tracking-widest">
                <Clock size={18} className="text-purple-400" /> Attack Reconstruction Timeline
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0 relative min-h-[500px] overflow-hidden">
              <div className="absolute left-6 top-6 bottom-6 w-px bg-slate-800 z-0"></div>
              <div className="p-6 space-y-5 relative z-10">
                <AnimatePresence>
                  {timeline.length === 0 ? (
                    <div className="text-center text-slate-500 pt-20">Waiting for telemetry...</div>
                  ) : timeline.map(event => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex gap-4 group"
                    >
                      <div className="relative z-10 mt-1 shrink-0">
                        <div className={`w-3 h-3 rounded-full border-2 border-slate-900 shadow-[0_0_10px_rgba(0,0,0,0.5)] 
                          ${event.type === 'alert' ? 'bg-rose-500' :
                            event.type === 'security' ? 'bg-amber-500' :
                              event.type === 'transaction' && event.status === 'BLOCKED' ? 'bg-rose-500' :
                                event.isAnomaly ? 'bg-orange-500' : 'bg-emerald-500'}`}
                        />
                      </div>
                      <div className={`flex-1 p-3 rounded-lg border text-sm shadow-md 
                        ${event.type === 'alert' || (event.type === 'transaction' && event.status === 'BLOCKED') ? 'bg-rose-950/20 border-rose-900/50' :
                          event.isAnomaly ? 'bg-orange-950/10 border-orange-900/30' : 'bg-slate-900 border-slate-800'}`}>
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-mono text-[10px] text-slate-400">{event.timestamp}</span>
                        </div>
                        <p className="font-bold text-slate-200">
                          {event.amount && <span className="text-emerald-400 mr-2">₹{event.amount}</span>}
                          {event.title}
                        </p>
                        <p className="text-slate-400 text-xs mt-1">{event.description}</p>
                        {event.status === 'BLOCKED' && <p className="text-[10px] font-bold text-rose-500 mt-2 tracking-widest uppercase flex items-center gap-1"><ShieldAlert size={10} /> BLOCKED BY CYBERDNA</p>}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </CardContent>
          </GlassCard>
        </div>

        {/* COL 3 COMPOSITE */}
        <div className="xl:col-span-4 flex flex-col gap-8">
          {/* MODULE 5: THREAT PREDICTION ENGINE */}
          <GlassCard className="border-teal-500/20">
            <CardHeader className="border-b border-white/5 pb-4">
              <CardTitle className="text-teal-400 flex items-center gap-2 text-sm uppercase tracking-widest">
                <Target size={18} /> Threat Prediction Engine
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-xs text-slate-400 uppercase tracking-widest mb-4">Predicted Next Attacker Action</p>
              <div className="space-y-4">
                {predictions.map((pred, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-300">{pred.action}</span>
                      <span className={`font-mono font-bold ${pred.probability > 70 ? 'text-amber-400' : 'text-slate-400'}`}>{pred.probability}%</span>
                    </div>
                    <Progress value={pred.probability} className="h-1.5 bg-slate-800" indicatorClassName={pred.probability > 70 ? 'bg-amber-500' : 'bg-teal-600'} />
                  </div>
                ))}
              </div>
            </CardContent>
          </GlassCard>

          {/* MODULE 6: AUTO RESPONSE ENGINE */}
          <GlassCard className={`flex-1 transition-colors duration-1000 ${autoResponseExecuted ? 'bg-emerald-950/20 border-emerald-500/30' : 'border-slate-800'}`}>
            <CardHeader className="border-b border-white/5 pb-4">
              <CardTitle className={`flex items-center gap-2 text-sm uppercase tracking-widest ${autoResponseExecuted ? 'text-emerald-400' : 'text-slate-400'}`}>
                <ShieldCheck size={18} /> Auto Response Engine
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
              {[
                { label: "Freeze Account", active: autoResponseExecuted },
                { label: "Block Beneficiary", active: autoResponseExecuted },
                { label: "Invalidate Session", active: autoResponseExecuted },
                { label: "Notify User", active: autoResponseExecuted },
                { label: "Generate Investigation Report", active: autoResponseExecuted },
                { label: "Escalate to SOC Team", active: autoResponseExecuted },
              ].map((action, i) => (
                <div key={i} className={`flex items-center gap-3 p-3 rounded-lg border text-sm transition-all duration-700
                   ${action.active ? 'bg-emerald-900/20 border-emerald-500/30 text-emerald-200 shadow-[0_0_10px_rgba(16,185,129,0.1)]' : 'bg-slate-900/50 border-slate-800 text-slate-500'}`}>
                  {action.active ? <CheckCircle size={16} className="text-emerald-500" /> : <Lock size={16} />}
                  {action.label}
                </div>
              ))}
              {autoResponseExecuted && (
                <div className="mt-4 pt-4 border-t border-emerald-900/30 text-center">
                  <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                    <Zap size={14} className="fill-emerald-400" /> THREAT NEUTRALIZED AUTOMATICALLY
                  </p>
                </div>
              )}
            </CardContent>
          </GlassCard>
        </div>
      </div>

      {/* MODULE 7: AI INVESTIGATION REPORT MODAL (OVERLAY) */}
      <AnimatePresence>
        {investigation.isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              ref={printRef}
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-[#020617] border border-blue-500/40 shadow-[0_0_50px_rgba(59,130,246,0.15)] rounded-2xl w-full max-w-3xl overflow-hidden flex flex-col relative"
            >
              {/* Background gradient for modal */}
              <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-blue-900/30 to-transparent pointer-events-none"></div>

              <div className="p-6 flex justify-between items-center border-b border-white/10 relative z-10">
                <div className="flex items-center gap-3">
                  <div className="bg-blue-600 p-2.5 rounded-xl"><FileText size={24} className="text-white" /></div>
                  <div>
                    <h2 className="text-2xl font-black text-white tracking-tight uppercase">AI Investigation Report</h2>
                    <p className="text-blue-300 font-mono text-sm tracking-wider">CASE ID: {investigation.caseId} • GENERATED INTERNALLY</p>
                  </div>
                </div>
                {!isExporting && (
                  <Button variant="ghost" size="icon" onClick={closeInvestigation} className="text-slate-400 hover:text-white rounded-full bg-white/5 hover:bg-rose-500/20 hover:text-rose-400">
                    <X size={24} />
                  </Button>
                )}
              </div>

              <div className="p-8 relative z-10 grid grid-cols-2 gap-8 bg-slate-900/50">

                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Attack Type</p>
                    <p className="text-xl font-bold text-rose-400">{investigation.attackType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-1">Root Cause Diagnosis</p>
                    <div className="p-3 rounded border border-rose-500/30 bg-rose-950/30 text-rose-200 text-sm">
                      {investigation.rootCause}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Key Metrics</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-center">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Confidence</p>
                        <p className="text-2xl font-black text-blue-400">{investigation.confidenceScore}%</p>
                      </div>
                      <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-center">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider mb-1">Loss Prevented</p>
                        <p className="text-2xl font-black text-emerald-400 flex items-center justify-center">₹{investigation.lossPrevented?.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Affected Assets</p>
                    <div className="flex gap-2 flex-wrap">
                      {investigation.affectedAssets?.map((asset, i) => (
                        <span key={i} className="px-3 py-1 bg-slate-800 border border-slate-600 rounded text-sm text-slate-300">{asset}</span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-widest mb-2">Automated Actions Taken</p>
                    <ul className="space-y-2">
                      {investigation.actionsTaken?.map((action, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-emerald-300 bg-emerald-950/20 border border-emerald-900/50 p-2 rounded">
                          <CheckCircle size={14} className="text-emerald-500" /> {action}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex justify-between items-center">
                    <div>
                      <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">Final Status</p>
                      <p className="text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-2">
                        <ShieldCheck size={16} /> {investigation.finalStatus}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {!isExporting && (
                <div className="p-5 border-t border-white/10 bg-slate-950 flex justify-end gap-4 relative z-10">
                  <Button variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800" onClick={closeInvestigation}>
                    Close Viewer
                  </Button>
                  <Button
                    className="bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/20 gap-2"
                    onClick={handleExportPDF}
                    disabled={isExporting}
                  >
                    <ArrowDown size={16} />
                    {isExporting ? 'Generating PDF...' : 'Download Official PDF Report'}
                  </Button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
