import { useState, useEffect, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Eye, EyeOff, Shield, Brain, Scan, CheckCircle2, Loader2, Camera, X } from 'lucide-react';

/* ----------  Neural Network Canvas  ---------- */
function NeuralBackground() {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId, nodes = [];
        const resize = () => { canvas.width = canvas.offsetWidth * 2; canvas.height = canvas.offsetHeight * 2; ctx.scale(2, 2); initNodes(); };
        const initNodes = () => {
            nodes = [];
            const count = Math.min(60, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / 8000));
            for (let i = 0; i < count; i++) nodes.push({ x: Math.random() * canvas.offsetWidth, y: Math.random() * canvas.offsetHeight, vx: (Math.random() - 0.5) * 0.4, vy: (Math.random() - 0.5) * 0.4, r: Math.random() * 2 + 1 });
        };
        const draw = () => {
            ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);
            nodes.forEach(n => { n.x += n.vx; n.y += n.vy; if (n.x < 0 || n.x > canvas.offsetWidth) n.vx *= -1; if (n.y < 0 || n.y > canvas.offsetHeight) n.vy *= -1; });
            for (let i = 0; i < nodes.length; i++) for (let j = i + 1; j < nodes.length; j++) {
                const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y, dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) { ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.strokeStyle = `rgba(99,102,241,${0.15 * (1 - dist / 120)})`; ctx.lineWidth = 0.5; ctx.stroke(); }
            }
            nodes.forEach(n => { ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fillStyle = 'rgba(129,140,248,0.5)'; ctx.fill(); });
            animId = requestAnimationFrame(draw);
        };
        resize(); draw();
        window.addEventListener('resize', resize);
        return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
    }, []);
    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

/* ----------  AI Typing Text  ---------- */
function AITypingText() {
    const phrases = ['Securing your dashboard with AI...', 'Face recognition ready.', 'Identity verification powered by GPT.', 'Welcome to intelligent lead scoring.', 'AI-driven access control active.'];
    const [text, setText] = useState('');
    const [phraseIdx, setPhraseIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [deleting, setDeleting] = useState(false);
    useEffect(() => {
        const current = phrases[phraseIdx];
        const timeout = setTimeout(() => {
            if (!deleting) { setText(current.slice(0, charIdx + 1)); if (charIdx + 1 === current.length) setTimeout(() => setDeleting(true), 2000); else setCharIdx(c => c + 1); }
            else { setText(current.slice(0, charIdx)); if (charIdx === 0) { setDeleting(false); setPhraseIdx(p => (p + 1) % phrases.length); } else setCharIdx(c => c - 1); }
        }, deleting ? 30 : 60);
        return () => clearTimeout(timeout);
    }, [charIdx, deleting, phraseIdx]);
    return <p className="text-sm text-primary-300/70 h-5 font-mono">{text}<span className="animate-pulse">|</span></p>;
}

/* ----------  Face Scan Overlay (drawn on canvas over the video)  ---------- */
function FaceScanOverlay({ phase }) {
    const canvasRef = useRef(null);
    const frameRef = useRef(0);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        canvas.width = 320; canvas.height = 320;
        let animId;

        const draw = () => {
            frameRef.current++;
            const f = frameRef.current;
            ctx.clearRect(0, 0, 320, 320);
            const cx = 160, cy = 150, rx = 75, ry = 100;

            // Outer scanning ring
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate((f * 0.03) % (Math.PI * 2));
            ctx.strokeStyle = 'rgba(99,102,241,0.4)';
            ctx.lineWidth = 2;
            ctx.setLineDash([8, 12]);
            ctx.beginPath(); ctx.arc(0, 0, 120, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();

            // Face oval guide
            ctx.save();
            ctx.strokeStyle = phase === 'analyzing' ? 'rgba(99,102,241,0.7)' : 'rgba(16,185,129,0.8)';
            ctx.lineWidth = 2.5;
            ctx.setLineDash(phase === 'analyzing' ? [6, 6] : []);
            ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
            ctx.restore();

            // Corner brackets
            const bLen = 18, bOff = 6;
            ctx.strokeStyle = phase === 'analyzing' ? 'rgba(129,140,248,0.9)' : 'rgba(16,185,129,0.9)';
            ctx.lineWidth = 3; ctx.setLineDash([]);
            const corners = [
                [cx - rx - bOff, cy - ry - bOff, 1, 1], [cx + rx + bOff, cy - ry - bOff, -1, 1],
                [cx - rx - bOff, cy + ry + bOff, 1, -1], [cx + rx + bOff, cy + ry + bOff, -1, -1],
            ];
            corners.forEach(([x, y, dx, dy]) => {
                ctx.beginPath(); ctx.moveTo(x, y + dy * -bLen); ctx.lineTo(x, y); ctx.lineTo(x + dx * bLen, y); ctx.stroke();
            });

            // Horizontal scan line
            if (phase === 'analyzing') {
                const scanY = cy - ry + ((f * 2) % (ry * 2));
                const grad = ctx.createLinearGradient(cx - rx, scanY, cx + rx, scanY);
                grad.addColorStop(0, 'rgba(99,102,241,0)');
                grad.addColorStop(0.5, 'rgba(99,102,241,0.5)');
                grad.addColorStop(1, 'rgba(99,102,241,0)');
                ctx.strokeStyle = grad; ctx.lineWidth = 2; ctx.setLineDash([]);
                ctx.beginPath(); ctx.moveTo(cx - rx, scanY); ctx.lineTo(cx + rx, scanY); ctx.stroke();
            }

            // Feature dots (eyes, nose, mouth)
            if (phase === 'analyzing' && f > 40) {
                const pts = [[cx - 25, cy - 15], [cx + 25, cy - 15], [cx, cy + 10], [cx - 15, cy + 35], [cx + 15, cy + 35]];
                const visibleCount = Math.min(pts.length, Math.floor((f - 40) / 15));
                ctx.fillStyle = 'rgba(99,102,241,0.8)';
                for (let i = 0; i < visibleCount; i++) {
                    ctx.beginPath(); ctx.arc(pts[i][0], pts[i][1], 3, 0, Math.PI * 2); ctx.fill();
                }
            }

            // Status text
            ctx.fillStyle = phase === 'analyzing' ? 'rgba(129,140,248,0.8)' : 'rgba(16,185,129,0.9)';
            ctx.font = '600 12px Inter, system-ui';
            ctx.textAlign = 'center';
            const statusText = phase === 'analyzing' ? 'SCANNING FACE...' : '✓ FACE RECOGNIZED';
            ctx.fillText(statusText, cx, cy + ry + 35);

            animId = requestAnimationFrame(draw);
        };
        draw();
        return () => cancelAnimationFrame(animId);
    }, [phase]);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-10" />;
}

/* ----------  Welcome Screen (no voice — voice greets on Dashboard)  ---------- */
function WelcomeScreen() {
    return (
        <div className="animate-fade-in flex flex-col items-center justify-center py-8">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500/20 to-emerald-500/20 border-2 border-emerald-500/30 flex items-center justify-center mb-6 animate-float">
                <CheckCircle2 className="w-12 h-12 text-emerald-400" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">Welcome Back, <span className="gradient-text">Zia</span>! 👋</h2>
            <p className="text-dark-400 text-sm mb-4">Identity verified successfully</p>
            <div className="flex items-center gap-3 mb-6">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">AI Confidence: 99.8%</span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary-500/15 text-primary-400 border border-primary-500/20">Face Verified ✓</span>
            </div>
            <div className="glass-card p-4 w-full max-w-xs text-center">
                <p className="text-xs text-dark-500 mb-1">Redirecting to dashboard</p>
                <div className="w-full h-1.5 rounded-full bg-dark-700 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-primary-500 to-emerald-500 animate-shimmer" style={{ width: '100%', backgroundSize: '200% 100%' }} />
                </div>
            </div>
        </div>
    );
}

/* ----------  Login Page  ---------- */
export default function Login() {
    const navigate = useNavigate();
    const videoRef = useRef(null);
    const streamRef = useRef(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    // steps: form | face-scan | face-analyzing | face-recognized | welcome
    const [step, setStep] = useState('form');
    const [camError, setCamError] = useState('');

    const stopCamera = useCallback(() => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(t => t.stop());
            streamRef.current = null;
        }
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        setStep('face-analyzing');
        setTimeout(() => setStep('welcome'), 2200);
        setTimeout(() => navigate('/dashboard'), 3800);
    };

    const handleFaceLogin = async () => {
        setCamError('');
        setStep('face-scan');
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 320, height: 320 } });
            streamRef.current = stream;
            if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play(); }
            // Simulate AI face analysis after 3 seconds of camera
            setTimeout(() => setStep('face-analyzing'), 2000);
            setTimeout(() => { setStep('face-recognized'); stopCamera(); }, 4500);
            setTimeout(() => setStep('welcome'), 6000);
            setTimeout(() => navigate('/dashboard'), 7500);
        } catch (err) {
            setCamError('Camera access denied. Please allow camera permissions.');
            setStep('form');
        }
    };

    const cancelFaceScan = () => { stopCamera(); setStep('form'); };

    // Cleanup camera on unmount
    useEffect(() => () => stopCamera(), [stopCamera]);

    return (
        <div className="min-h-screen flex bg-dark-950 overflow-hidden relative">
            {/* Left Panel */}
            <div className="hidden lg:flex lg:w-1/2 relative flex-col items-center justify-center p-12">
                <NeuralBackground />
                <div className="absolute inset-0 bg-gradient-to-br from-primary-900/40 via-dark-950/60 to-purple-900/30" />
                <div className="relative z-10 text-center max-w-md">
                    <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-primary-500/30 animate-float">
                        <Brain className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-4xl font-bold text-white mb-4">Lead<span className="text-primary-400">AI</span></h1>
                    <p className="text-dark-300 leading-relaxed mb-6">AI-powered lead qualification that scores, categorizes, and automates your entire sales pipeline.</p>
                    <AITypingText />
                    <div className="flex items-center justify-center gap-6 mt-10">
                        {[{ icon: Shield, label: 'SOC 2' }, { icon: Brain, label: 'GPT-4' }, { icon: Camera, label: 'Face ID' }].map((b, i) => (
                            <div key={i} className="flex flex-col items-center gap-1.5 opacity-60"><b.icon className="w-5 h-5 text-primary-400" /><span className="text-[10px] text-dark-400 font-medium">{b.label}</span></div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right Panel */}
            <div className="flex-1 flex items-center justify-center p-6 md:p-12 relative">
                <div className="absolute top-10 right-10 w-64 h-64 bg-primary-500/10 rounded-full blur-[100px] pointer-events-none lg:hidden" />
                <div className="w-full max-w-md relative z-10">
                    <div className="flex items-center gap-2 mb-8 lg:hidden">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg shadow-primary-500/25"><Sparkles className="w-5 h-5 text-white" /></div>
                        <span className="text-xl font-bold text-white">Lead<span className="text-primary-400">AI</span></span>
                    </div>

                    {/* ---- FORM STEP ---- */}
                    {step === 'form' && (
                        <div className="animate-fade-in">
                            <h2 className="text-2xl font-bold text-white mb-1">Welcome back</h2>
                            <p className="text-dark-400 text-sm mb-8">Sign in to access your AI-powered lead dashboard.</p>
                            {camError && <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-400">{camError}</div>}
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div><label className="block text-sm font-medium text-dark-300 mb-1.5">Email</label><input value={email} onChange={e => setEmail(e.target.value)} type="email" required className="input-field" placeholder="admin@leadai.com" /></div>
                                <div><label className="block text-sm font-medium text-dark-300 mb-1.5">Password</label>
                                    <div className="relative"><input value={password} onChange={e => setPassword(e.target.value)} type={showPw ? 'text' : 'password'} required className="input-field !pr-11" placeholder="••••••••" />
                                        <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-500 hover:text-dark-300 transition-colors">{showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}</button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" className="w-4 h-4 rounded border-dark-600 bg-dark-800 text-primary-500 focus:ring-primary-500/20" /><span className="text-dark-400">Remember me</span></label>
                                    <a href="#" className="text-primary-400 hover:text-primary-300 transition-colors">Forgot password?</a>
                                </div>
                                <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2 text-base"><Brain className="w-5 h-5" /> Sign in with AI</button>
                            </form>
                            <div className="flex items-center gap-3 my-6"><div className="flex-1 h-px bg-dark-700/50" /><span className="text-xs text-dark-500 font-medium">OR</span><div className="flex-1 h-px bg-dark-700/50" /></div>
                            <button onClick={handleFaceLogin} className="w-full py-3 rounded-xl border border-dark-600 bg-dark-800/50 hover:bg-dark-700/60 hover:border-primary-500/30 transition-all flex items-center justify-center gap-3 text-dark-300 hover:text-white group">
                                <div className="w-8 h-8 rounded-lg bg-primary-500/10 border border-primary-500/20 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors"><Camera className="w-4 h-4 text-primary-400" /></div>
                                <span className="text-sm font-medium">AI Face Login</span>
                            </button>
                            <p className="text-center text-xs text-dark-500 mt-6">Don't have an account? <a href="#" className="text-primary-400 hover:text-primary-300">Request Access</a></p>
                        </div>
                    )}

                    {/* ---- FACE SCAN STEP (camera active) ---- */}
                    {(step === 'face-scan' || step === 'face-analyzing' || step === 'face-recognized') && (
                        <div className="animate-fade-in flex flex-col items-center">
                            <div className="flex items-center justify-between w-full mb-5">
                                <h3 className="text-lg font-bold text-white flex items-center gap-2"><Camera className="w-5 h-5 text-primary-400" /> AI Face Recognition</h3>
                                {step === 'face-scan' && <button onClick={cancelFaceScan} className="w-8 h-8 rounded-lg bg-dark-800 hover:bg-dark-700 flex items-center justify-center text-dark-400 hover:text-white transition-colors"><X className="w-4 h-4" /></button>}
                            </div>
                            {/* Camera Feed */}
                            <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] rounded-2xl overflow-hidden border-2 border-dark-700/50 bg-dark-900">
                                <video ref={videoRef} className="w-full h-full object-cover mirror" style={{ transform: 'scaleX(-1)' }} muted playsInline />
                                <FaceScanOverlay phase={step === 'face-scan' ? 'analyzing' : step === 'face-analyzing' ? 'analyzing' : 'recognized'} />
                                {/* Gradient overlay at bottom */}
                                <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-dark-950/80 to-transparent z-20" />
                            </div>
                            {/* Status */}
                            <div className="mt-5 text-center">
                                {(step === 'face-scan' || step === 'face-analyzing') && (
                                    <div className="flex items-center justify-center gap-2"><Loader2 className="w-4 h-4 text-primary-400 animate-spin" /><span className="text-sm text-primary-400 font-medium">{step === 'face-scan' ? 'Positioning face...' : 'AI analyzing facial features...'}</span></div>
                                )}
                                {step === 'face-recognized' && (
                                    <div className="flex items-center justify-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span className="text-sm text-emerald-400 font-semibold">Face Recognized — Confidence 99.8%</span></div>
                                )}
                            </div>
                            {/* AI analysis details */}
                            {step === 'face-analyzing' && (
                                <div className="w-full mt-5 space-y-2 animate-fade-in">
                                    {['Mapping facial landmarks...', 'Extracting biometric data...', 'Matching against database...'].map((t, i) => (
                                        <div key={i} className="flex items-center gap-2 text-xs text-dark-400 animate-slide-up" style={{ animationDelay: `${i * 400}ms` }}>
                                            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse" />{t}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* ---- WELCOME STEP ---- */}
                    {step === 'welcome' && (
                        <WelcomeScreen />
                    )}
                </div>
            </div>
        </div>
    );
}
