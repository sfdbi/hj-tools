// 个人办公工具集 · 栏目首页：办公类小工具目录（内层密码保护）
import { Link } from 'react-router';

const OFFICE_TOOLS = [
  {
    key: 'sign',
    name: '正反桌签生成器',
    desc: '逐个输入或批量导入 TXT 名单，一键生成 A4 正反双面桌签（华文新魏大字，一页一个），支持 Word / PDF 两种格式。',
    icon: '🖨️',
    path: '/office/sign',
    tags: ['座签', '批量生成', 'Word / PDF'],
  },
  // 预留：后续个人办公小工具在此追加
];

export default function OfficeHome() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a2540] via-[#0e3a5f] to-[#123f66]">
      <header className="border-b border-[#d4af37]/25 bg-[#0a2540]/70 backdrop-blur">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-lg border border-[#2b5a82] px-3 py-1.5 text-xs text-slate-300 transition hover:border-[#d4af37]/60 hover:text-[#e6c15a]"
            >
              ← 返回工具集
            </Link>
            <div className="text-lg font-bold tracking-wide text-white">
              个人办公工具集
            </div>
          </div>
          <span className="rounded-full border border-[#d4af37]/40 px-3 py-1 text-[11px] text-[#e6c15a]">
            内部使用
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-white">
            办公小工具 <span className="ml-2 text-sm font-normal text-slate-400">点击卡片进入</span>
          </h2>
          <div className="mt-2 h-px w-32 bg-gradient-to-r from-[#d4af37] to-transparent" />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {OFFICE_TOOLS.map((t) => (
            <Link
              key={t.key}
              to={t.path}
              className="group rounded-xl border border-[#2b5a82] bg-[#0d2f4e]/80 p-5 shadow-lg transition hover:border-[#d4af37]/60 hover:bg-[#103a5f] hover:shadow-[#d4af37]/10 hover:shadow-xl"
            >
              <div className="mb-3 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-[#1a4a74] to-[#0e3a5f] text-xl ring-1 ring-[#d4af37]/30">
                  {t.icon}
                </span>
                <div className="text-[15px] font-semibold text-white group-hover:text-[#e6c15a]">
                  {t.name}
                </div>
              </div>
              <p className="mb-4 text-xs leading-5 text-slate-300">{t.desc}</p>
              <div className="flex items-center gap-1.5">
                {t.tags.map((tag) => (
                  <span key={tag} className="rounded bg-[#1a4a74] px-2 py-0.5 text-[10px] text-slate-300">
                    {tag}
                  </span>
                ))}
                <span className="ml-auto text-xs text-[#d4af37] opacity-0 transition group-hover:opacity-100">
                  进入 →
                </span>
              </div>
            </Link>
          ))}
          <div className="rounded-xl border border-dashed border-[#2b5a82]/70 bg-[#0d2f4e]/40 p-5">
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#12395c]/60 text-xl opacity-60">
                🗂️
              </span>
              <div className="text-[15px] font-semibold text-slate-400">预留工具窗口</div>
            </div>
            <p className="mb-4 text-xs leading-5 text-slate-500">后续个人办公工具将部署于此。</p>
            <span className="rounded border border-slate-600/50 px-2 py-0.5 text-[10px] text-slate-500">
              即将上线
            </span>
          </div>
        </div>
      </main>

      <footer className="border-t border-[#d4af37]/15 py-4 text-center text-[11px] text-slate-500">
        汉江局技术管理室 · 工具集 — 个人办公工具集
      </footer>
    </div>
  );
}
