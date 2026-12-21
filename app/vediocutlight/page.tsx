import type { Metadata } from 'next';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import { generateBreadcrumbs } from '../lib/breadcrumbs';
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

export default function VedioCutLight() {
  const breadcrumbs = generateBreadcrumbs('/vediocutlight');
  const { demoYoutubeId, demoVideoTitle, macVersion, macFileSize, macDownloadUrl, threadsUrl } =
    vediocutlightConfig;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHero
        title="VedioCutLight"
        subtitle="把剪片的時間省下來，再去練習"
        category="hero-vediocutlight"
        defaultGradient="from-violet-600 to-indigo-600"
      />

      <div className="max-w-6xl mx-auto px-6 py-4">
        <Breadcrumb items={breadcrumbs} />
      </div>

      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg text-gray-700 leading-relaxed text-center">
            專為每天錄練習影片的人做的自動剪輯工具。
            你架好手機錄了一整晚，回家還要花一小時找片段、剪慢動作——
            這件事交給 VedioCutLight 就好。
          </p>

          {/* 示範影片 */}
          <div className="mt-12">
            {demoYoutubeId ? (
              <div className="aspect-video w-full overflow-hidden rounded-lg shadow-md">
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
              <div className="aspect-video w-full rounded-lg shadow-md bg-gray-100 flex items-center justify-center">
                <p className="text-gray-500">🎬 示範影片即將上架</p>
              </div>
            )}
          </div>

          {/* 怎麼運作 */}
          <h2 className="text-3xl font-bold text-center mt-20 mb-10">怎麼運作</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-6 border rounded-xl shadow-sm bg-white"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.text}</p>
              </div>
            ))}
          </div>

          {/* 下載 */}
          <h2 className="text-3xl font-bold text-center mt-20 mb-10">下載</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="p-6 border rounded-xl shadow-sm bg-white text-center">
              <div className="text-4xl mb-4">🍎</div>
              <h3 className="text-xl font-semibold mb-2">Mac 版 {macVersion}</h3>
              <p className="text-gray-600 text-sm mb-6">
                Apple Silicon（M 系列晶片），{macFileSize}，免費下載
              </p>
              <a
                href={macDownloadUrl}
                className="inline-block px-6 py-3 bg-black text-white rounded-lg text-lg font-semibold hover:opacity-80 transition"
              >
                免費下載 Mac 版
              </a>
              <p className="text-gray-500 text-xs leading-relaxed mt-6 text-left">
                首次開啟說明：這個版本還沒有經過 Apple 簽署，第一次打開可能會被擋下。
                如果出現無法開啟的提示，請到「系統設定 → 隱私權與安全性」，
                找到 VedioCutLight 後點「仍要開啟」即可（macOS 15 之後右鍵開啟已無效）。
              </p>
            </div>

            <div className="p-6 border rounded-xl shadow-sm bg-white text-center">
              <div className="text-4xl mb-4">🪟</div>
              <h3 className="text-xl font-semibold mb-2">Windows 版</h3>
              <p className="text-gray-600 text-sm mb-6">
                製作中，正在徵測試者。
                用 Windows 又每天錄練習影片的話，歡迎來留言，好了第一時間通知你。
              </p>
              <a
                href={threadsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 border border-black rounded-lg text-lg font-semibold hover:bg-black hover:text-white transition"
              >
                到 Threads 留言
              </a>
            </div>
          </div>

          <p className="text-center text-gray-600 mt-12">
            下載了也歡迎回報使用心得，好的壞的都想聽：
            <a
              href={threadsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-black"
            >
              Threads @threepoint.shawn
            </a>
          </p>

          <p className="text-center text-gray-400 text-xs mt-8">
            VedioCutLight 在你的電腦本機分析影片，不會上傳任何檔案。
            目前免費，仍在開發中，功能會持續更新。
          </p>
        </div>
      </section>
    </main>
  );
}
