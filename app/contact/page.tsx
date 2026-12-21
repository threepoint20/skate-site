'use client';

import { useState, useEffect } from 'react';
import PageHero from '../components/PageHero';
import Breadcrumb from '../components/Breadcrumb';
import { generateBreadcrumbs } from '../lib/breadcrumbs';
import ProtectedRoute from '../components/ProtectedRoute';
import { getSiteContent, DEFAULT_CONTENT } from '../lib/siteContent';

export default function Contact() {
  const breadcrumbs = generateBreadcrumbs('/contact');
  const [content, setContent] = useState<Record<string, string>>(DEFAULT_CONTENT);
  const t = (key: string) => content[key] ?? '';
  // 線上表單尚未串接寄信服務：不送出任何資料，並誠實告知使用者
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    getSiteContent().then(setContent);
  }, []);

  return (
    <ProtectedRoute requiredPermission="edit_content">
      <main className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <PageHero
        title={t('contact.hero.title')}
        subtitle={t('contact.hero.subtitle')}
        category="hero-contact"
        defaultGradient="from-purple-600 to-pink-600"
      />

      {/* Breadcrumb */}
      <div className="max-w-6xl mx-auto px-6 py-4">
        <Breadcrumb items={breadcrumbs} />
      </div>

      {/* Contact Form & Info */}
      <section className="px-6 py-24">
        <div className="max-w-3xl mx-auto">
          <div>
            {/* Contact Form */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h2 className="text-3xl font-bold mb-6 text-black">發送訊息</h2>
              <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-sm text-yellow-800">
                線上表單尚未開通寄送功能，請先透過電子郵件，或到 Threads／Instagram 私訊 @threepoint.shawn 與我們聯絡。
              </div>
              <form
                className="space-y-6"
                method="post"
                onSubmit={(e) => {
                  e.preventDefault();
                  setShowNotice(true);
                }}
              >
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    姓名 *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="請輸入您的姓名"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    電子郵件 *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="請輸入您的電子郵件"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    電話號碼
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="請輸入您的電話號碼"
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    主題 *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">請選擇主題</option>
                    <option value="general">一般詢問</option>
                    <option value="course">課程相關</option>
                    <option value="equipment">裝備諮詢</option>
                    <option value="event">活動報名</option>
                    <option value="partnership">合作提案</option>
                    <option value="feedback">意見回饋</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    訊息內容 *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="請詳細描述您的問題或需求..."
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  發送訊息
                </button>
                {showNotice && (
                  <p role="alert" className="text-sm text-red-600">
                    您的訊息「尚未」送出：線上表單目前還沒有串接寄信服務。請複製內容，改用電子郵件，或到 Threads／Instagram 私訊 @threepoint.shawn 聯絡我們。
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">常見問題</h2>
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">如何報名滑板課程？</h3>
              <p className="text-gray-600">
                您可以透過電子郵件，或到 Threads／Instagram 私訊 @threepoint.shawn 來詢問課程。我們會在收到您的訊息後24小時內回覆。
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">需要自備滑板嗎？</h3>
              <p className="text-gray-600">
                初學者課程我們提供滑板租借服務，但建議有一定基礎後購買自己的滑板。我們也提供裝備選購諮詢服務。
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">課程適合什麼年齡？</h3>
              <p className="text-gray-600">
                我們的課程適合6歲以上的所有年齡層。我們有專門的兒童班、青少年班和成人班，確保每個人都能得到適合的指導。
              </p>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-3">如果天氣不好怎麼辦？</h3>
              <p className="text-gray-600">
                我們有室內練習場地，雨天或天氣不佳時課程會轉移到室內進行。如需取消課程，我們會提前通知並安排補課。
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
    </ProtectedRoute>
  );
}