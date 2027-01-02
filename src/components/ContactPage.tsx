import React, { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { sendViaResend } from '../utils/resendClient';

const TOPIC_OPTIONS = [
  'Genel Mesaj',
  'Öneri ve Görüş',
  'Teknik Destek',
  'Abonelik ve Ödeme',
] as const;

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [topic, setTopic] = useState<string>(TOPIC_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [result, setResult] = useState<{ sent: boolean; detail?: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSending || !name.trim() || !message.trim()) return;

    setIsSending(true);
    setResult(null);
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();
    const trimmedReplyTo = replyTo.trim();

    const mailResult = await sendViaResend({
      type: 'contact',
      ...(trimmedReplyTo ? { replyTo: trimmedReplyTo } : {}),
      payload: {
        name: trimmedName,
        topic,
        reference: '',
        message: trimmedMessage,
      },
    });

    setResult({
      sent: mailResult.sent,
      detail: mailResult.error,
    });
    setIsSending(false);
  };

  const handleReset = () => {
    setName('');
    setReplyTo('');
    setTopic(TOPIC_OPTIONS[0]);
    setMessage('');
    setResult(null);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-12 space-y-4">
      <div className="text-center border-b border-slate-200 dark:border-slate-800 pb-3.5 space-y-1">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0F2942] dark:text-sky-200">
          Bize Ulaşın
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Sorularınız, görüşleriniz veya destek talepleriniz için doğrudan mesaj gönderebilirsiniz
        </p>
      </div>

      {result?.sent ? (
        <div className="bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 rounded-xl p-5 text-center space-y-3">
          <CheckCircle2
            className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#0F2942] dark:text-sky-200">
              Mesajınız Gönderildi
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              İletiniz başarıyla tarafımıza ulaştı. En kısa sürede dönüş yapılacaktır.
            </p>
          </div>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 rounded-lg transition-colors cursor-pointer"
          >
            Yeni Mesaj Gönder
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-4 sm:p-5 space-y-3.5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Ad Soyad
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Adınız ve soyadınız"
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="contact-topic"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Konu
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
              >
                {TOPIC_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              E-posta Adresiniz (Yanıt İçin · İsteğe Bağlı)
            </label>
            <input
              id="contact-email"
              type="email"
              value={replyTo}
              onChange={(e) => setReplyTo(e.target.value)}
              placeholder="ornek@eposta.com"
              className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Mesajınız
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Mesajınızı buraya yazın..."
              className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-lg focus:outline-none focus:border-[#0F2942] dark:focus:border-sky-400 resize-y"
            />
          </div>

          {result && !result.sent && (
            <p
              role="status"
              aria-live="polite"
              className="rounded-lg border border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200 px-3 py-2 text-xs break-words"
            >
              {result.detail || 'Mesaj gönderilemedi. Lütfen kısa süre sonra tekrar deneyin.'}
            </p>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={isSending}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F2942] dark:bg-sky-700 hover:bg-[#173B5E] dark:hover:bg-sky-600 disabled:opacity-60 rounded-lg transition-colors cursor-pointer"
            >
              {isSending ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{isSending ? 'Gönderiliyor...' : 'Mesaj Gönder'}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
