import { useState, useCallback } from "react";
import { Copy, RefreshCw, Check, Shield, Zap, AlertTriangle, Lock, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";

// ── Common password breach list ───────────────────────────────────────────────
const COMMON_PASSWORDS = new Set([
  "password","123456","123456789","12345678","12345","1234567","password1",
  "iloveyou","admin","welcome","monkey","dragon","master","abc123","letmein",
  "login","princess","qwerty","solo","passw0rd","starwars","shadow","sunshine",
  "superman","michael","football","baseball","batman","trustno1","hello","charlie",
  "donald","password123","qwerty123","zxcvbnm","asdfghjkl","1q2w3e4r","111111",
  "654321","123321","666666","123123","000000","1234","password2","test","test123",
  "qazwsx","123qwe","1qaz2wsx","abc","access","job","joshua","password3","pokemon",
  "master1","jordan","harley","ranger","hunter","dakota","cowboy","crystal","george",
  "jennifer","thomas","jessica","joshua","andrew","michelle","robert","madison",
  "dallas","mookie","taylor","austin","thunder","matrix","secret","696969",
  "whatever","cheese","123abc","monkey1","killer","maverick","ginger","nicholas",
  "hardcore","cookie","asdf","golf","hockey","nascar","coffee","baseball1",
]);

function getCharsetSize(pwd: string): number {
  let size = 0;
  if (/[a-z]/.test(pwd)) size += 26;
  if (/[A-Z]/.test(pwd)) size += 26;
  if (/[0-9]/.test(pwd)) size += 10;
  if (/[^a-zA-Z0-9]/.test(pwd)) size += 32;
  return size || 1;
}

function calcEntropy(pwd: string): number {
  if (!pwd) return 0;
  return Math.floor(pwd.length * Math.log2(getCharsetSize(pwd)));
}

const GUESSES_PER_SEC = 1e10;

function formatCrackTime(entropy: number): { label: string; color: string } {
  const seconds = Math.pow(2, entropy) / GUESSES_PER_SEC;
  const minute = 60, hour = 3600, day = 86400, year = 3.156e7;
  if (seconds < 1)        return { label: "Instantly",            color: "#ef4444" };
  if (seconds < minute)   return { label: `${Math.round(seconds)} seconds`, color: "#ef4444" };
  if (seconds < hour)     return { label: `${Math.round(seconds / minute)} minutes`, color: "#f59e0b" };
  if (seconds < day)      return { label: `${Math.round(seconds / hour)} hours`, color: "#f59e0b" };
  if (seconds < year)     return { label: `${Math.round(seconds / day)} days`, color: "#d97706" };
  if (seconds < year*1e3) return { label: `${Math.round(seconds / year)} years`, color: "#16a34a" };
  if (seconds < year*1e6) return { label: `${Math.round(seconds / (year*1000))}k years`, color: "#16a34a" };
  return { label: "Millions of years", color: "#16a34a" };
}

function getStrength(entropy: number, isCommon: boolean): {
  label: string; score: number; color: string; bg: string;
} {
  if (isCommon || entropy === 0) return { label: "Breached",   score: 0, color: "#ef4444", bg: "#fef2f2" };
  if (entropy < 28)              return { label: "Very Weak",  score: 1, color: "#ef4444", bg: "#fef2f2" };
  if (entropy < 40)              return { label: "Weak",       score: 2, color: "#f59e0b", bg: "#fffbeb" };
  if (entropy < 56)              return { label: "Fair",       score: 3, color: "#d97706", bg: "#fffbeb" };
  if (entropy < 72)              return { label: "Strong",     score: 4, color: "#16a34a", bg: "#f0fdf4" };
  return                                { label: "Very Strong",score: 5, color: "rgb(30,58,138)", bg: "#eff6ff" };
}

function getAnalysis(pwd: string): string[] {
  const tips: string[] = [];
  if (pwd.length < 12)    tips.push("Use at least 12 characters");
  if (!/[A-Z]/.test(pwd)) tips.push("Add uppercase letters (A-Z)");
  if (!/[a-z]/.test(pwd)) tips.push("Add lowercase letters (a-z)");
  if (!/[0-9]/.test(pwd)) tips.push("Include numbers (0–9)");
  if (!/[^a-zA-Z0-9]/.test(pwd)) tips.push("Add special characters (!@#$%^&*)");
  if (/(.)\1{2,}/.test(pwd)) tips.push("Avoid repeated characters (e.g. 'aaa')");
  if (/012|123|234|345|456|567|678|789|890|abc|bcd|cde|qwerty/i.test(pwd))
    tips.push("Avoid sequential patterns (e.g. 'abc', '123')");
  return tips;
}

const CHARSETS = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{}|;:,.<>?",
};

function generatePassword(opts: {
  length: number; lower: boolean; upper: boolean; numbers: boolean; symbols: boolean;
}): string {
  let charset = "";
  const mustInclude: string[] = [];
  if (opts.lower)   { charset += CHARSETS.lowercase; mustInclude.push(CHARSETS.lowercase[Math.floor(Math.random()*26)]); }
  if (opts.upper)   { charset += CHARSETS.uppercase; mustInclude.push(CHARSETS.uppercase[Math.floor(Math.random()*26)]); }
  if (opts.numbers) { charset += CHARSETS.numbers;   mustInclude.push(CHARSETS.numbers[Math.floor(Math.random()*10)]); }
  if (opts.symbols) { charset += CHARSETS.symbols;   mustInclude.push(CHARSETS.symbols[Math.floor(Math.random()*CHARSETS.symbols.length)]); }
  if (!charset) return "";
  const arr = new Uint32Array(opts.length);
  crypto.getRandomValues(arr);
  const generated = Array.from(arr).map(n => charset[n % charset.length]);
  mustInclude.forEach((ch, i) => { generated[i % generated.length] = ch; });
  for (let i = generated.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [generated[i], generated[j]] = [generated[j], generated[i]];
  }
  return generated.join("");
}

function EntropyMeter({ entropy }: { entropy: number }) {
  const maxVisual = 128;
  const pct = Math.min((entropy / maxVisual) * 100, 100);
  const color = entropy < 28 ? "#ef4444" : entropy < 40 ? "#f59e0b" : entropy < 56 ? "#d97706" : entropy < 72 ? "#16a34a" : "rgb(30,58,138)";
  return (
    <div>
      <div className="flex justify-between mb-1.5 text-xs text-slate-400">
        <span>Entropy</span>
        <span className="font-mono font-bold" style={{ color }}>{entropy} bits</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden bg-gray-200">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
      <div className="flex justify-between mt-1 text-[10px] text-slate-400 font-mono">
        <span>0</span><span>32</span><span>64</span><span>96</span><span>128+</span>
      </div>
    </div>
  );
}

function ToggleOption({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2.5 cursor-pointer group select-none">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="relative w-9 h-5 rounded-full transition-all duration-200 flex-shrink-0 focus:outline-none"
        style={{
          background: checked ? "rgba(30,58,138,0.15)" : "rgb(229,231,235)",
          border: checked ? "1px solid rgba(30,58,138,0.4)" : "1px solid rgb(209,213,219)",
        }}
      >
        <span
          className="absolute top-0.5 w-4 h-4 rounded-full transition-all duration-200"
          style={{
            left: checked ? "calc(100% - 18px)" : "2px",
            background: checked ? "rgb(30,58,138)" : "#9ca3af",
          }}
        />
      </button>
      <span className="text-sm text-slate-600 group-hover:text-slate-800 transition-colors">{label}</span>
    </label>
  );
}

const card = {
  background: "rgb(255,255,255)",
  border: "1px solid rgb(229,231,235)",
};

export default function PasswordCheckerPage() {
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [copied, setCopied] = useState(false);
  const [genCopied, setGenCopied] = useState(false);
  const [generated, setGenerated] = useState("");
  const [length, setLength] = useState(20);
  const [useLower, setUseLower] = useState(true);
  const [useUpper, setUseUpper] = useState(true);
  const [useNumbers, setUseNumbers] = useState(true);
  const [useSymbols, setUseSymbols] = useState(true);

  const entropy = calcEntropy(password);
  const isCommon = COMMON_PASSWORDS.has(password.toLowerCase());
  const strength = getStrength(entropy, isCommon);
  const crackTime = formatCrackTime(entropy);
  const tips = getAnalysis(password);
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^a-zA-Z0-9]/.test(password);

  const handleCopy = useCallback((text: string, setter: (v: boolean) => void) => {
    navigator.clipboard.writeText(text).then(() => {
      setter(true);
      toast.success("Copied to clipboard!");
      setTimeout(() => setter(false), 2000);
    });
  }, []);

  const handleGenerate = useCallback(() => {
    const pwd = generatePassword({ length, lower: useLower, upper: useUpper, numbers: useNumbers, symbols: useSymbols });
    setGenerated(pwd);
    setGenCopied(false);
  }, [length, useLower, useUpper, useNumbers, useSymbols]);

  const strengthBars = Array.from({ length: 5 }, (_, i) => i < strength.score);

  const checks = [
    { label: "Lowercase (a–z)", ok: hasLower },
    { label: "Uppercase (A–Z)", ok: hasUpper },
    { label: "Numbers (0–9)",   ok: hasNumber },
    { label: "Symbols (!@#…)",  ok: hasSymbol },
    { label: "12+ characters",  ok: password.length >= 12 },
    { label: "Not a common password", ok: !isCommon && password.length > 0 },
  ];

  return (
    <div className="pt-20 pb-16 min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-mono font-semibold mb-5 bg-blue-100 border border-blue-200 text-blue-900">
            <Lock size={11} /> SECURITY TOOL
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-800 mb-3 leading-tight">
            Password <span className="gradient-text">Strength Checker</span>
          </h1>
          <p className="text-slate-500 text-base max-w-xl mx-auto">
            Analyze your password's entropy, estimated crack time, and breach exposure.
            Then generate a cryptographically secure replacement.
          </p>
        </div>

        {/* Analyzer card */}
        <div className="rounded-2xl p-6 mb-6 shadow-sm" style={card}>
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">
            Password Analyzer
          </h2>

          {/* Input */}
          <div className="relative mb-5">
            <input
              type={showPwd ? "text" : "password"}
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Type or paste your password here…"
              className="w-full py-4 pl-4 pr-24 rounded-xl text-base text-slate-800 placeholder-slate-400 outline-none transition-all duration-300 font-mono bg-gray-50"
              style={{
                border: `1px solid ${password ? strength.color + "50" : "rgb(229,231,235)"}`,
              }}
              onFocus={e => { e.currentTarget.style.borderColor = "rgba(30,58,138,0.4)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(30,58,138,0.08)"; }}
              onBlur={e => { e.currentTarget.style.boxShadow = "none"; if (!password) e.currentTarget.style.borderColor = "rgb(229,231,235)"; }}
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              {password && (
                <button onClick={() => handleCopy(password, setCopied)} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 transition-colors" title="Copy password">
                  {copied ? <Check size={15} className="text-green-600" /> : <Copy size={15} />}
                </button>
              )}
              <button onClick={() => setShowPwd(!showPwd)} className="w-8 h-8 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 transition-colors">
                {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          {/* Strength bars */}
          {password && (
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Strength</span>
                <span className="text-sm font-black font-mono" style={{ color: strength.color }}>{strength.label}</span>
              </div>
              <div className="flex gap-1.5">
                {strengthBars.map((filled, i) => (
                  <div key={i} className="flex-1 h-2 rounded-full transition-all duration-500"
                    style={{ background: filled ? strength.color : "rgb(229,231,235)" }} />
                ))}
              </div>
            </div>
          )}

          <EntropyMeter entropy={entropy} />

          {password && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-5">
              {[
                { label: "Length", value: `${password.length} chars`, color: "rgb(30,58,138)" },
                { label: "Entropy", value: `${entropy} bits`, color: strength.color },
                { label: "Charset Size", value: `${getCharsetSize(password)} chars`, color: "rgb(126,34,206)" },
              ].map(stat => (
                <div key={stat.label} className="rounded-xl px-3 py-3 text-center bg-gray-50 border border-gray-200">
                  <div className="text-lg font-black font-mono" style={{ color: stat.color }}>{stat.value}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Crack time + breach */}
        {password && (
          <div className="grid sm:grid-cols-2 gap-5 mb-6">
            <div className="rounded-2xl p-5 shadow-sm" style={card}>
              <div className="flex items-center gap-2 mb-3">
                <Zap size={15} style={{ color: crackTime.color }} />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Estimated Crack Time</span>
              </div>
              <div className="text-2xl font-black font-mono mb-1" style={{ color: crackTime.color }}>{crackTime.label}</div>
              <p className="text-xs text-slate-400">At 10 billion guesses/sec (high-end GPU cluster). Worst-case offline attack estimate.</p>
            </div>

            <div className="rounded-2xl p-5 shadow-sm"
              style={{ ...card, border: isCommon ? "1px solid rgb(254,202,202)" : "1px solid rgb(187,247,208)" }}>
              <div className="flex items-center gap-2 mb-3">
                {isCommon ? <AlertTriangle size={15} className="text-red-500" /> : <Shield size={15} className="text-green-600" />}
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Breach Detection</span>
              </div>
              <div className="text-xl font-black font-mono mb-1" style={{ color: isCommon ? "#ef4444" : "#16a34a" }}>
                {isCommon ? "⚠ EXPOSED" : "✓ Not Found"}
              </div>
              <p className="text-xs text-slate-400">
                {isCommon
                  ? "This password appears in common password lists and is highly vulnerable to dictionary attacks."
                  : "Not found in our common breach database. Use a password manager for best results."}
              </p>
            </div>
          </div>
        )}

        {/* Checklist + tips */}
        {password && (
          <div className="grid sm:grid-cols-2 gap-5 mb-6">
            <div className="rounded-2xl p-5 shadow-sm" style={card}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Security Checklist</h3>
              <div className="space-y-2.5">
                {checks.map(({ label, ok }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                      style={{
                        background: ok ? "rgb(220,252,231)" : "rgb(254,242,242)",
                        border: ok ? "1px solid rgb(187,247,208)" : "1px solid rgb(254,202,202)",
                        color: ok ? "#16a34a" : "#ef4444",
                      }}>
                      {ok ? "✓" : "✗"}
                    </span>
                    <span className={`text-sm ${ok ? "text-slate-700" : "text-slate-400"}`}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl p-5 shadow-sm" style={card}>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                {tips.length === 0 ? "All Checks Passed 🎉" : "Improvement Tips"}
              </h3>
              {tips.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 gap-2">
                  <Shield size={28} className="text-green-600" />
                  <p className="text-sm text-green-600 font-semibold">Excellent password!</p>
                  <p className="text-xs text-slate-400 text-center">Your password meets all security criteria.</p>
                </div>
              ) : (
                <ul className="space-y-2.5">
                  {tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                      <span className="text-sm text-slate-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* Generator */}
        <div className="rounded-2xl p-6 shadow-sm" style={{ background: "rgb(255,255,255)", border: "1px solid rgb(233,213,255)" }}>
          <div className="flex items-center gap-2 mb-5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-purple-100 border border-purple-200">
              <RefreshCw size={14} style={{ color: "rgb(126,34,206)" }} />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-800">Secure Password Generator</h2>
              <p className="text-xs text-slate-400">Cryptographically random using Web Crypto API</p>
            </div>
          </div>

          {/* Length slider */}
          <div className="mb-5">
            <div className="flex justify-between mb-2">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Length</span>
              <span className="text-sm font-black font-mono" style={{ color: "rgb(126,34,206)" }}>{length} characters</span>
            </div>
            <input
              type="range" min={8} max={64} value={length}
              onChange={e => setLength(Number(e.target.value))}
              className="w-full h-2 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(90deg, rgb(126,34,206) ${((length - 8) / 56) * 100}%, rgb(229,231,235) 0%)`,
                accentColor: "rgb(126,34,206)",
              }}
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
              <span>8</span><span>20</span><span>32</span><span>48</span><span>64</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-5">
            <ToggleOption label="Lowercase (a–z)" checked={useLower} onChange={setUseLower} />
            <ToggleOption label="Uppercase (A–Z)" checked={useUpper} onChange={setUseUpper} />
            <ToggleOption label="Numbers (0–9)"   checked={useNumbers} onChange={setUseNumbers} />
            <ToggleOption label="Symbols (!@#…)"  checked={useSymbols} onChange={setUseSymbols} />
          </div>

          <button onClick={handleGenerate}
            className="w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 mb-4 transition-all duration-300 text-white"
            style={{ background: "linear-gradient(135deg, rgb(126,34,206), rgb(109,40,217))", boxShadow: "0 2px 8px rgba(126,34,206,0.3)" }}>
            <RefreshCw size={15} />
            Generate Secure Password
          </button>

          {generated && (
            <div className="rounded-xl p-4 flex items-center gap-3 bg-purple-50 border border-purple-200">
              <code className="flex-1 font-mono text-sm text-slate-800 break-all leading-relaxed">{generated}</code>
              <button onClick={() => handleCopy(generated, setGenCopied)}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 transition-all duration-200 flex-shrink-0"
                style={{ background: genCopied ? "rgb(220,252,231)" : "rgb(243,244,246)" }}>
                {genCopied ? <Check size={15} className="text-green-600" /> : <Copy size={15} />}
              </button>
            </div>
          )}

          {generated && (
            <div className="mt-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
              <p className="text-xs text-slate-600">
                <span className="text-blue-700 font-semibold">Pro tip:</span> Store this in a password manager like Bitwarden, 1Password, or Dashlane — never reuse passwords across sites.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
