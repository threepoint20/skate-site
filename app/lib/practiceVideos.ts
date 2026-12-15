// 練習紀錄影片清單：新增影片時在陣列最前面加一筆即可（新的排前面）
// youtubeId 取自 YouTube 連結，例如 https://youtu.be/9zRRUiIRwtc 的 ID 是 9zRRUiIRwtc
// 影片需設為公開或不公開（unlisted），私人影片無法在網站播放
export interface PracticeVideo {
  youtubeId: string;
  title: string;
  date: string; // YYYY-MM-DD
  note?: string;
}

export const practiceVideos: PracticeVideo[] = [
  {
    youtubeId: '9zRRUiIRwtc',
    title: 'Practice Ollie again',
    date: '2026-12-14',
    note: 'Ollie 練習紀錄',
  },
];
