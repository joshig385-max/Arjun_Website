import { ShieldCheck, Cpu, Activity, Wrench, Users, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-cyan-600 to-blue-600 p-2.5 rounded-xl text-white shadow-lg">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-700 to-blue-800 bg-clip-text text-transparent">NEERVEDA</span>
              <span className="block text-xs font-semibold tracking-widest text-slate-500 uppercase">Smart RO Ecosystem</span>
            </div>
          </div>
          <div>
            <a href="/login" className="px-5 py-2.5 rounded-xl bg-cyan-600 text-white font-medium shadow-md hover:bg-cyan-700 transition">
              Portal Login
            </a>
          </div>
        </div>
      </header>

      <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-cyan-50/50 via-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-cyan-100 text-cyan-800 px-4 py-1.5 rounded-full text-xs font-semibold uppercase mb-6">
            <ShieldCheck className="w-4 h-4 text-cyan-600" />
            <span>Enterprise Grade Smart RO & Service Platform</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Next-Gen Water Purification & <span className="text-cyan-600">Smart IoT Telemetry</span>
          </h1>
          <p className="text-lg text-slate-600 mb-10">
            Complete production-ready platform managing RO sales, real-time water quality monitoring, automated preventive maintenance, and technician workflows.
          </p>
          <a href="/login" className="inline-flex items-center px-8 py-4 rounded-xl bg-cyan-600 text-white font-semibold shadow-lg hover:bg-cyan-700 transition">
            Access Command Center <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </div>
      </section>
    </div>
  );
}
