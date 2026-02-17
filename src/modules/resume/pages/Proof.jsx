import { Rocket, ShieldCheck, FileText, CheckCircle } from 'lucide-react'

export default function Proof() {
    return (
        <div className="min-h-full bg-slate-50 flex items-center justify-center p-12">
            <div className="max-w-xl w-full text-center space-y-8 animate-in fade-in zoom-in duration-700">
                <div className="relative mx-auto w-24 h-24">
                    <div className="absolute inset-0 bg-indigo-500/20 rounded-full animate-ping" />
                    <div className="relative w-24 h-24 bg-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-indigo-200">
                        <Rocket className="w-10 h-10 text-white" />
                    </div>
                </div>

                <div className="space-y-2">
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase">Proof of Work</h1>
                    <p className="text-slate-500 font-medium">This is a placeholder for your building artifacts.</p>
                </div>

                <div className="grid grid-cols-1 gap-4 text-left">
                    {[
                        "Route Rail Established",
                        "Premium Design System Applied",
                        "Two-Column Builder Skeleton",
                        "Live Preview Logic Ready"
                    ].map((text, i) => (
                        <div key={i} className="p-4 bg-white border border-slate-100 rounded-2xl flex items-center gap-4 shadow-sm">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span className="text-sm font-bold text-slate-700 uppercase tracking-wide">{text}</span>
                        </div>
                    ))}
                </div>

                <div className="pt-8 opacity-50">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-200 rounded-full text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">
                        Project Status: In Development
                    </div>
                </div>
            </div>
        </div>
    )
}
