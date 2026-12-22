import type { Metadata } from 'next';
import { vediocutlightConfig } from '../lib/vediocutlight';

export const metadata: Metadata = {
  title: 'VedioCutLight | SkateInfo',
  description:
    'VedioCutLight：專為每天錄練習影片的人做的自動剪輯工具，自動剪掉準備與等待、用敲板聲抓起跳做慢動作，把剪片的時間省下來，再去練習。',
};

const features = [
  {
    icon: '✂️',
    title: '自動剪掉準備與等待',
    text: '錄了一小時，真正滑起來、跳起來的只有幾分鐘。VedioCutLight 自動找出滑行片段，把走回去、等待、調整的時間剪掉，不用再自己看完原檔找片段。',
  },
  {
    icon: '🔊',
    title: '敲板聲抓起跳，自動慢動作',
    text: '用敲板和落地的聲音抓出起跳瞬間，自動把關鍵片段做成 0.4x 慢動作，落地姿勢和腳位看得清清楚楚。',
  },
  {
    icon: '⏱️',
    title: '幾十秒完成',
    text: '選好影片、按下去，幾十秒就剪好。省下來的時間，拿去再多練幾趟。',
  },
];

// 賽博龐克風格：深色底、霓虹青/洋紅/黃、掃描線與網格、切角卡片、故障字標題
const cyberStyles = `
  .cyber-page {
    background:
      radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255, 0, 200, 0.18), transparent),
      radial-gradient(ellipse 60% 40% at 90% 30%, rgba(0, 240, 255, 0.12), transparent),
      linear-gradient(rgba(0, 240, 255, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 240, 255, 0.05) 1px, transparent 1px),
      #05010d;
    background-size: auto, auto, 42px 42px, 42px 42px, auto;
    color: #e6f6ff;
  }
  .cyber-scanlines::before {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    background: repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 1px, transparent 1px 3px);
    z-index: 40;
  }
  .cyber-glitch {
    position: relative;
    text-shadow: 0 0 18px rgba(0, 240, 255, 0.65), 0 0 42px rgba(255, 0, 200, 0.45);
  }
  .cyber-glitch::before, .cyber-glitch::after {
    content: attr(data-text);
    position: absolute;
    inset: 0;
    overflow: hidden;
  }
  .cyber-glitch::before {
    color: #00f0ff;
    transform: translate(-3px, 0);
    clip-path: inset(12% 0 55% 0);
    opacity: 0.75;
  }
  .cyber-glitch::after {
    color: #ff00c8;
    transform: translate(3px, 0);
    clip-path: inset(58% 0 8% 0);
    opacity: 0.75;
  }
  .cyber-card {
    background: rgba(10, 6, 32, 0.82);
    border: 1px solid rgba(0, 240, 255, 0.45);
    box-shadow: 0 0 0 1px rgba(255, 0, 200, 0.15), 0 0 24px rgba(0, 240, 255, 0.14), inset 0 0 32px rgba(0, 240, 255, 0.05);
    clip-path: polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 22px 100%, 0 calc(100% - 22px));
  }
  .cyber-btn-primary {
    background: #fcee0a;
    color: #05010d;
    clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
    box-shadow: 0 0 22px rgba(252, 238, 10, 0.45);
    transition: filter 0.15s ease, transform 0.15s ease;
  }
  .cyber-btn-primary:hover { filter: brightness(1.12); transform: translateY(-1px); }
  .cyber-btn-ghost {
    border: 1px solid #00f0ff;
    color: #00f0ff;
    clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
    box-shadow: inset 0 0 18px rgba(0, 240, 255, 0.12), 0 0 16px rgba(0, 240, 255, 0.18);
    transition: background 0.15s ease, color 0.15s ease;
  }
  .cyber-btn-ghost:hover { background: rgba(0, 240, 255, 0.14); color: #ffffff; }
  .cyber-frame {
    border: 1px solid rgba(255, 0, 200, 0.55);
    box-shadow: 0 0 28px rgba(255, 0, 200, 0.28), 0 0 64px rgba(0, 240, 255, 0.14);
    clip-path: polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 26px 100%, 0 calc(100% - 26px));
  }
`;

export default function VedioCutLight() {
  const { demoYoutubeId, demoVideoTitle, macVersion, macFileSize, macDownloadUrl, threadsUrl } =
    vediocutlightConfig;

  return (
    <main className="cyber-page cyber-scanlines min-h-screen">
      <style>{cyberStyles}</style>

      {/* Hero */}
      <section className="px-6 pt-24 pb-16 text-center">
        <p className="font-mono text-xs tracking-[0.4em] text-[#00f0ff] mb-6">
          {'// AUTO-CUT SYSTEM ONLINE'}
        </p>
        <h1
          data-text="VedioCutLight"
          className="cyber-glitch text-5xl md:text-7xl font-black tracking-tight text-white"
        >
          VedioCutLight
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-semibold text-[#fcee0a]">
          把剪片的時間省下來，再去練習
        </p>
        <div className="mx-auto mt-10 h-px w-56 bg-gradient-to-r from-transparent via-[#ff00c8] to-transparent" />
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-relaxed text-center text-cyan-100/85">
            專為每天錄練習影片的人做的自動剪輯工具。
            你架好手機錄了一整晚，回家還要花一小時找片段、剪慢動作——
            這件事交給 VedioCutLight 就好。
          </p>

          {/* 示範影片 */}
          <div className="mt-12">
            {demoYoutubeId ? (
              <div className="cyber-frame aspect-video w-full overflow-hidden bg-black">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${demoYoutubeId}`}
                  title={demoVideoTitle}
                  className="h-full w-full border-0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="cyber-frame aspect-video w-full bg-black/60 flex items-center justify-center">
                <p className="font-mono text-[#00f0ff]">🎬 示範影片即將上架</p>
              </div>
            )}
          </div>

          {/* 怎麼運作 */}
          <h2 className="text-3xl font-black text-center mt-24 mb-4 text-white">
            <span className="text-[#ff00c8]">{'['}</span> 怎麼運作{' '}
            <span className="text-[#ff00c8]">{']'}</span>
          </h2>
          <p className="font-mono text-xs tracking-[0.35em] text-center text-[#00f0ff]/70 mb-10">
            HOW IT WORKS
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => (
              <div key={feature.title} className="cyber-card p-6">
                <p className="font-mono text-xs text-[#fcee0a] mb-3">
                  {`0${index + 1} //`}
                </p>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2 text-white">{feature.title}</h3>
                <p className="text-cyan-100/70 text-sm leading-relaxed">{feature.text}</p>
              </div>
            ))}
          </div>

          {/* 下載 */}
          <h2 className="text-3xl font-black text-center mt-24 mb-4 text-white">
            <span className="text-[#00f0ff]">{'['}</span> 下載{' '}
            <span className="text-[#00f0ff]">{']'}</span>
          </h2>
          <p className="font-mono text-xs tracking-[0.35em] text-center text-[#ff00c8]/80 mb-10">
            DOWNLOAD
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="cyber-card p-6 text-center">
              <div className="text-4xl mb-4">🍎</div>
              <h3 className="text-xl font-bold mb-2 text-white">Mac 版 {macVersion}</h3>
              <p className="text-cyan-100/70 text-sm mb-6">
                Apple Silicon（M 系列晶片），{macFileSize}，免費下載
              </p>
              <a
                href={macDownloadUrl}
                className="cyber-btn-primary inline-block px-8 py-3 text-lg font-black"
              >
                免費下載 Mac 版
              </a>
              <p className="text-cyan-100/50 text-xs leading-relaxed mt-6 text-left">
                首次開啟說明：這個版本還沒有經過 Apple 簽署，第一次打開可能會被擋下。
                如果出現無法開啟的提示，請到「系統設定 → 隱私權與安全性」，
                找到 VedioCutLight 後點「仍要開啟」即可（macOS 15 之後右鍵開啟已無效）。
              </p>
            </div>

            <div className="cyber-card p-6 text-center">
              <div className="text-4xl mb-4">🪟</div>
              <h3 className="text-xl font-bold mb-2 text-white">Windows 版</h3>
              <p className="text-cyan-100/70 text-sm mb-6">
                製作中，正在徵測試者。
                用 Windows 又每天錄練習影片的話，歡迎來留言，好了第一時間通知你。
              </p>
              <a
                href={threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-btn-ghost inline-block px-8 py-3 text-lg font-bold"
              >
                到 Threads 留言
              </a>
            </div>
          </div>

          <p className="text-center text-cyan-100/75 mt-12">
            下載了也歡迎回報使用心得，好的壞的都想聽：
            <a
              href={threadsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00f0ff] underline decoration-[#ff00c8] underline-offset-4 hover:text-white"
            >
              Threads @threepoint.shawn
            </a>
          </p>

          <p className="text-center text-cyan-100/40 text-xs mt-8 font-mono">
            VedioCutLight 在你的電腦本機分析影片，不會上傳任何檔案。
            目前免費，仍在開發中，功能會持續更新。
          </p>
        </div>
      </section>
    </main>
  );
}
