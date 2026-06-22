import React, { useState } from 'react';

interface Answer {
  authorName: string;
  content: string;
  createdAt: string;
}

interface ForumCardProps {
  id: string;
  title: string;
  category: string;
  authorName: string;
  content: string;
  answers: Answer[];
  onReplySubmit: (id: string, replyText: string) => Promise<void>;
}

export const ForumCard: React.FC<ForumCardProps> = ({
  id,
  title,
  category,
  authorName,
  content,
  answers,
  onReplySubmit
}) => {
  const [replyText, setReplyText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    setIsSubmitting(true);
    try {
      await onReplySubmit(id, replyText);
      setReplyText('');
    } catch (err) {
      console.error("Failed to post response", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-slate-300 transition-colors">
      <div className="flex items-center justify-between gap-4 mb-3">
        <span className="bg-indigo-50 text-indigo-700 text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
          {category}
        </span>
        <span className="text-xs text-slate-500">Asked by {authorName}</span>
      </div>

      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm mb-6 leading-relaxed whitespace-pre-wrap">{content}</p>

      {/* Answer List Section */}
      <div className="border-t border-slate-100 pt-4 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
          Responses ({answers.length})
        </h4>
        
        {answers.map((ans, idx) => (
          <div key={idx} className="bg-slate-50 rounded-lg p-4 text-sm border border-slate-100">
            <div className="flex justify-between items-center mb-1">
              <span className="font-semibold text-slate-800">{ans.authorName}</span>
              <span className="text-xs text-slate-400">
                {new Date(ans.createdAt).toLocaleDateString()}
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">{ans.content}</p>
          </div>
        ))}
      </div>

      {/* Quick Reply Form */}
      <form onSubmit={handleSubmit} className="mt-5 pt-4 border-t border-slate-100 flex gap-2">
        <input
          type="text"
          placeholder="Share your insight or response..."
          value={replyText}
          onChange={(e) => setReplyText(e.target.value)}
          className="flex-1 text-sm border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500 bg-slate-50 focus:bg-white transition-all"
          disabled={isSubmitting}
        />
        <button
          type="submit"
          disabled={isSubmitting || !replyText.trim()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Posting...' : 'Reply'}
        </button>
      </form>
    </div>
  );
};
