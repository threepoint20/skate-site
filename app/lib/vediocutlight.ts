// VedioCutLight 頁面設定
// 示範影片上傳 YouTube（公開或不公開皆可，私人影片無法在網站播放）後，
// 把連結裡的影片 ID 填進 demoYoutubeId 即可，例如
// https://youtu.be/9zRRUiIRwtc 的 ID 是 9zRRUiIRwtc。
// 留空時頁面會顯示「示範影片即將上架」，不會嵌入任何影片。
export const vediocutlightConfig = {
  demoYoutubeId: '',
  demoVideoTitle: 'VedioCutLight 實錄操作示範',
  macVersion: 'v1.1.0',
  macFileSize: '約 32.7 MB',
  // 下載計數連結（src 標記來源為本站）
  macDownloadUrl:
    'https://script.google.com/macros/s/AKfycbws63anQTLLQJV_VIPpclSUnOqqEEo7evrVQc33CEZq1xGyCd_wZTvHe4bGpltQ-MUQsQ/exec?src=skatesite',
  threadsUrl: 'https://www.threads.com/@threepoint.shawn',
};
