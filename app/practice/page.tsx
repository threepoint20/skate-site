import type { Metadata } from 'next';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import { generateBreadcrumbs } from '../lib/breadcrumbs';
import { practiceVideos } from '../lib/practiceVideos';

export const metadata: Metadata = {
  title: '練習紀錄 | SkateInfo',
  description: '滑板練習影片紀錄：Ollie 與各種技巧的練習過程。',
};

export default function Practice() {
  const breadcrumbs = generateBreadcrumbs('/practice');

  return (
    <main className="min-h-screen bg-background text-foreground">
      <PageHero
        title="練習紀錄"
        subtitle="一步一步來，把每次練習都記錄下來"
        category="hero-practice"
        defaultGradient="from-orange-600 to-red-600"
      />

      <div className="max-w-6xl mx-auto px-6 py-4">
        <Breadcrumb items={breadcrumbs} />
      </div>

      <section className="px-6 py-16">
        <div className="max-w-4xl mx-auto space-y-16">
          {practiceVideos.map((video) => (
            <article key={video.youtubeId}>
              <h2 className="text-2xl font-bold mb-2">{video.title}</h2>
              <p className="text-sm text-gray-500 mb-4">{video.date}</p>
              <div className="aspect-video w-full overflow-hidden rounded-lg shadow-md">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                  title={video.title}
                  className="h-full w-full border-0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              {video.note && <p className="mt-4 text-gray-700">{video.note}</p>}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
