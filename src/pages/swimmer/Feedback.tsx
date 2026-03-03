import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, Send } from 'lucide-react';

export const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Mock submission
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto mt-12 text-center space-y-4">
        <div className="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
          <Send className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900">感谢您的反馈!</h2>
        <p className="text-slate-500">您的意见将帮助我们改善泳池体验。</p>
        <Button variant="outline" onClick={() => { setSubmitted(false); setRating(0); setComment(''); }}>
          提交其他反馈
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">体验留言</h1>
      <Card>
        <CardHeader>
          <CardTitle>为您的体验评分</CardTitle>
          <CardDescription>您今天的游泳体验如何？</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="focus:outline-none transition-transform hover:scale-110"
                >
                  <Star
                    className={`h-10 w-10 ${
                      star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">留言内容</label>
              <textarea
                className="flex min-h-[120px] w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="告诉我们您喜欢什么，或者我们可以在哪些方面做得更好..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={rating === 0}>
              提交反馈
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};
