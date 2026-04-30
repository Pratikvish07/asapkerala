import { useState } from 'react';
import { Edit3, MessageCircleMore, Plus, Save, Send, Star, Trash2, X } from 'lucide-react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';

type FeedbackPost = {
  id: string;
  title: string;
  category: string;
  rating: number;
  message: string;
  status: 'Posted' | 'Updated';
};

const starterFeedback: FeedbackPost[] = [
  {
    id: 'feedback-1',
    title: 'LMS classes are easy to follow',
    category: 'Learning Experience',
    rating: 5,
    message: 'Recorded sessions and live reminders are helping me stay consistent with my purchased course.',
    status: 'Posted',
  },
  {
    id: 'feedback-2',
    title: 'Need better assignment notifications',
    category: 'Platform Support',
    rating: 4,
    message: 'It would help if assignment alerts appeared earlier inside the dashboard and email notifications.',
    status: 'Posted',
  },
];

const categories = ['Learning Experience', 'Platform Support', 'Mentor Support', 'Payments', 'Community'];

export function StudentFeedbackPage() {
  const [feedbackPosts, setFeedbackPosts] = useState<FeedbackPost[]>(starterFeedback);
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);

  const resetForm = () => {
    setTitle('');
    setCategory(categories[0]);
    setRating(5);
    setBody('');
    setEditingId(null);
    setShowForm(false);
  };

  const handlePost = () => {
    if (!title.trim() || !body.trim()) {
      setMessage('Please fill in feedback title and message before posting.');
      return;
    }

    if (editingId) {
      setFeedbackPosts((prev) =>
        prev.map((post) =>
          post.id === editingId
            ? { ...post, title: title.trim(), category, rating, message: body.trim(), status: 'Updated' }
            : post,
        ),
      );
      setMessage('Feedback updated successfully.');
    } else {
      setFeedbackPosts((prev) => [
        {
          id: `feedback-${Date.now()}`,
          title: title.trim(),
          category,
          rating,
          message: body.trim(),
          status: 'Posted',
        },
        ...prev,
      ]);
      setMessage('Feedback posted successfully.');
    }

    resetForm();
  };

  const handleEdit = (post: FeedbackPost) => {
    setEditingId(post.id);
    setTitle(post.title);
    setCategory(post.category);
    setRating(post.rating);
    setBody(post.message);
    setShowForm(true);
    setMessage('');
  };

  const handleDelete = (id: string) => {
    setFeedbackPosts((prev) => prev.filter((post) => post.id !== id));
    if (editingId === id) {
      resetForm();
    }
    setMessage('Feedback deleted successfully.');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Community"
        title="Feedback"
        description="Post, edit, and delete student feedback about learning experience, platform support, and community services."
        actions={
          <button
            type="button"
            className="btn-primary inline-flex items-center gap-2"
            onClick={() => setShowForm((prev) => !prev)}
          >
            <Plus className="h-4 w-4" />
            {showForm ? 'Close Form' : 'Post Feedback'}
          </button>
        }
      />

      <ActionFeedback message={message} tone="info" />

      {showForm ? (
        <SurfaceSection title={editingId ? 'Edit feedback' : 'Post feedback'}>
          <div className="grid gap-4">
            <input
              className="input-field"
              placeholder="Feedback title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <select className="input-field" value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <select className="input-field" value={rating} onChange={(event) => setRating(Number(event.target.value))}>
                {[5, 4, 3, 2, 1].map((item) => (
                  <option key={item} value={item}>
                    {item} Star
                  </option>
                ))}
              </select>
            </div>
            <textarea
              className="input-field min-h-28"
              placeholder="Write your feedback..."
              value={body}
              onChange={(event) => setBody(event.target.value)}
            />
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn-primary inline-flex items-center gap-2" onClick={handlePost}>
                {editingId ? <Save className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                {editingId ? 'Save Feedback' : 'Post Feedback'}
              </button>
              <button type="button" className="btn-outline" onClick={resetForm}>
                <X className="h-4 w-4" /> Cancel
              </button>
            </div>
          </div>
        </SurfaceSection>
      ) : null}

      <SurfaceSection title="Feedback posts">
        <div className="space-y-4">
          {feedbackPosts.map((post) => (
            <div key={post.id} className="rounded-xl border border-grayBorder px-4 py-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{post.title}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {post.category} | {post.status}
                  </p>
                </div>
                <div className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-sm font-semibold text-amber-700">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-500" />
                  {post.rating}/5
                </div>
              </div>
              <div className="mt-4 flex items-start gap-2 text-sm leading-6 text-slate-600">
                <MessageCircleMore className="mt-0.5 h-4 w-4 text-slate-400" />
                <span>{post.message}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="rounded-lg border border-grayBorder bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  onClick={() => handleEdit(post)}
                >
                  <Edit3 className="mr-2 inline h-4 w-4" />
                  Edit
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                  onClick={() => handleDelete(post.id)}
                >
                  <Trash2 className="mr-2 inline h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}
