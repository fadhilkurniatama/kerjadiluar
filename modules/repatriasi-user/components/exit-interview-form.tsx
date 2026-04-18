'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';
import { TExitInterviewQuestion, TExitInterviewForm } from '@/hooks/repatriasi-user/type.d';
import { useSubmitExitInterview } from '@/hooks/repatriasi-user/hook';

export default function ExitInterviewForm({ questions }: { questions: TExitInterviewQuestion[] }) {
  const [rating, setRating] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const { mutate, isLoading } = useSubmitExitInterview();

  const handleSubmit = () => {
    const form: TExitInterviewForm = { rating, answers };
    mutate(form, { onSuccess: () => setSubmitted(true) });
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-6 text-center space-y-2">
        <p className="text-3xl">🎉</p>
        <p className="font-semibold text-green-800">Terima kasih atas feedback Anda!</p>
        <p className="text-sm text-green-600">Exit interview berhasil dikirim.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 space-y-5">
      <p className="font-semibold text-gray-900">Exit Interview</p>

      <div>
        <p className="mb-2 text-sm font-medium text-gray-700">Rating Pengalaman Keseluruhan</p>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((s) => (
            <button key={s} onClick={() => setRating(s)}>
              <Star className={`h-8 w-8 transition-colors ${s <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {questions.map((q) => (
          <div key={q.id}>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">{q.question}</label>
            <textarea rows={3} value={answers[q.id] ?? ''} onChange={(e) => setAnswers((a) => ({ ...a, [q.id]: e.target.value }))}
              className="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              placeholder="Jawaban Anda..." />
          </div>
        ))}
      </div>

      <button onClick={handleSubmit} disabled={rating === 0 || isLoading}
        className="w-full rounded-lg bg-orange-500 py-2.5 text-sm font-medium text-white hover:bg-orange-600 disabled:opacity-50">
        {isLoading ? 'Mengirim...' : 'Kirim Exit Interview'}
      </button>
    </div>
  );
}
