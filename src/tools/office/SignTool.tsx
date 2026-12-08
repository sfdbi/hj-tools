// 个人办公工具集 — 正反桌签生成器：壳页面
// 工具本体为自包含页面（public/sign/index.html），通过 iframe 嵌入
import { Link } from 'react-router';

const TOOL_URL = './sign/index.html';

export default function SignTool() {
  return (
    <div className="flex h-screen flex-col bg-[#0a2540]">
      <header className="flex flex-wrap items-center gap-3 border-b border-[#d4af37]/25 bg-[#0a2540]/90 px-4 py-2.5">
        <Link
          to="/office"
          className="rounded-lg border border-[#2b5a82] px-3 py-1.5 text-xs text-slate-300 transition hover:border-[#d4af37]/60 hover:text-[#e6c15a]"
        >
          ← 返回个人办公工具集
        </Link>
        <div className="text-sm font-semibold text-white">
          🖨️ 正反桌签生成器
          <span className="ml-2 text-[11px] font-normal text-slate-400">
            批量名单 → A4 正反双面桌签（Word / PDF）
          </span>
        </div>
        <a
          href={TOOL_URL}
          target="_blank"
          rel="noreferrer"
          className="ml-auto rounded-lg border border-[#2b5a82] px-3 py-1.5 text-xs text-slate-300 transition hover:border-[#d4af37]/60 hover:text-[#e6c15a]"
        >
          ⛶ 新窗口打开
        </a>
      </header>
      <iframe
        src={TOOL_URL}
        title="正反桌签生成器"
        className="w-full flex-1 border-0 bg-[#f4f6f9]"
      />
    </div>
  );
}
