// 个人办公工具集 · 内层密码门禁
// 与站点大门同一原理：SHA-256 校验，纯静态"防随手访问"级别
import { useState } from 'react';

// SHA-256("CJWzy@2026")
const OFFICE_PASSWORD_HASH = '7c242dc1b4da6abdc89e6824e63ac713d5e2c29b02f7aa56b7fd1227eefb2291';
const AUTH_KEY = 'hj-office-auth';

async function sha256Hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export default function OfficeGate({ children }: { children: React.ReactNode }) {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(AUTH_KEY) === '1');
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState(false);
  const [checking, setChecking] = useState(false);

  if (authed) return <>{children}</>;

  const submit = async () => {
    if (!pwd || checking) return;
    setChecking(true);
    try {
      const hash = await sha256Hex(pwd);
      if (hash === OFFICE_PASSWORD_HASH) {
        sessionStorage.setItem(AUTH_KEY, '1');
        setAuthed(true);
      } else {
        setError(true);
        setPwd('');
      }
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#0a2540] via-[#0e3a5f] to-[#0a2540]">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#d4af37]/10 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-[#3b82f6]/15 blur-3xl" />
      </div>

      <div className="relative w-[380px] rounded-2xl border border-[#d4af37]/30 bg-[#0d2f4e]/90 p-8 shadow-2xl backdrop-blur">
        <div className="mb-1 text-center text-[13px] tracking-[0.3em] text-[#d4af37]">
          汉江局技术管理室 · 工具集
        </div>
        <h1 className="mb-6 text-center text-2xl font-bold text-white">个人办公工具集</h1>
        <div className="mx-auto mb-6 h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent" />

        <label className="mb-2 block text-xs text-slate-300">栏目密码</label>
        <input
          type="password"
          value={pwd}
          autoFocus
          onChange={(e) => {
            setPwd(e.target.value);
            setError(false);
          }}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="请输入栏目密码"
          className={`w-full rounded-lg border bg-[#0a2540]/80 px-3 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition ${
            error ? 'border-red-400' : 'border-[#2b5a82] focus:border-[#d4af37]'
          }`}
        />
        {error && <div className="mt-2 text-xs text-red-400">密码错误，请重试</div>}

        <button
          onClick={submit}
          disabled={checking || !pwd}
          className="mt-5 w-full rounded-lg bg-gradient-to-r from-[#c9a227] to-[#e6c15a] py-2.5 text-sm font-semibold text-[#0a2540] transition hover:brightness-110 disabled:opacity-50"
        >
          {checking ? '验证中…' : '进入栏目'}
        </button>

        <div className="mt-6 text-center text-[11px] text-slate-400">
          个人办公工具集 · 仅限内部使用
        </div>
      </div>
    </div>
  );
}
