import { useMemo, useState } from 'react';
import { Edit3, MessageSquare, Plus, Save, Send, Trash2, X } from 'lucide-react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { forumThreads } from '../../data/mockData';

type Thread = {
  id: string;
  title: string;
  filter: string;
  college: string;
  replies: number;
  activity: string;
  comments: string[];
};

const starterThreads: Thread[] = forumThreads.map((thread, index) => ({
  id: `thread-${index + 1}`,
  title: thread.title,
  filter:
    thread.filter === 'Course'
      ? index === 0
        ? 'React Frontend'
        : 'General'
      : thread.filter === 'College'
        ? 'General'
        : thread.filter,
  college:
    thread.filter === 'College'
      ? index === 1
        ? 'CET'
        : 'General'
      : 'General',
  replies: thread.replies,
  activity: thread.activity,
  comments: [],
}));

export function StudentForumPage() {
  const [threads, setThreads] = useState<Thread[]>(starterThreads);
  const [message, setMessage] = useState('');
  const [courseFilter, setCourseFilter] = useState('All');
  const [collegeFilter, setCollegeFilter] = useState('All');
  const [newThreadTitle, setNewThreadTitle] = useState('');
  const [newThreadBody, setNewThreadBody] = useState('');
  const [newThreadCourse, setNewThreadCourse] = useState('General');
  const [newThreadCollege, setNewThreadCollege] = useState('General');
  const [showForm, setShowForm] = useState(false);
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});
  const [editingThreadId, setEditingThreadId] = useState<string | null>(null);
  const [editingTitle, setEditingTitle] = useState('');
  const [editingBody, setEditingBody] = useState('');

  const courseOptions = ['All', 'General', 'React Frontend', 'Data Analytics', 'Medical Coding'];
  const collegeOptions = ['All', 'General', 'CET', 'Model', 'STC'];

  const filteredThreads = useMemo(() => {
    return threads.filter((thread) => {
      const matchCourse = courseFilter === 'All' || thread.filter === courseFilter;
      const matchCollege = collegeFilter === 'All' || thread.college === collegeFilter;
      return matchCourse && matchCollege;
    });
  }, [threads, courseFilter, collegeFilter]);

  const resetComposer = () => {
    setNewThreadTitle('');
    setNewThreadBody('');
    setNewThreadCourse('General');
    setNewThreadCollege('General');
    setShowForm(false);
  };

  const addThread = () => {
    if (!newThreadTitle.trim() || !newThreadBody.trim()) {
      setMessage('Please fill in both title and post content.');
      return;
    }

    setThreads((prev) => [
      {
        id: `thread-${Date.now()}`,
        title: newThreadTitle.trim(),
        filter: newThreadCourse,
        college: newThreadCollege,
        replies: 0,
        activity: 'Just now',
        comments: [newThreadBody.trim()],
      },
      ...prev,
    ]);
    resetComposer();
    setMessage('Forum post created successfully.');
  };

  const startEdit = (thread: Thread) => {
    setEditingThreadId(thread.id);
    setEditingTitle(thread.title);
    setEditingBody(thread.comments[0] ?? '');
    setMessage('');
  };

  const saveEdit = (threadId: string) => {
    if (!editingTitle.trim() || !editingBody.trim()) {
      setMessage('Title and post content are required to update the forum post.');
      return;
    }

    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              title: editingTitle.trim(),
              comments: [editingBody.trim(), ...thread.comments.slice(1)],
              activity: 'Updated just now',
            }
          : thread,
      ),
    );
    setEditingThreadId(null);
    setEditingTitle('');
    setEditingBody('');
    setMessage('Forum post updated successfully.');
  };

  const deleteThread = (threadId: string) => {
    setThreads((prev) => prev.filter((thread) => thread.id !== threadId));
    if (editingThreadId === threadId) {
      setEditingThreadId(null);
      setEditingTitle('');
      setEditingBody('');
    }
    setMessage('Forum post deleted successfully.');
  };

  const addReply = (threadId: string) => {
    const text = replyInputs[threadId];
    if (!text?.trim()) {
      setMessage('Write a reply before posting.');
      return;
    }

    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === threadId
          ? {
              ...thread,
              comments: [...thread.comments, text.trim()],
              replies: thread.replies + 1,
              activity: 'Active now',
            }
          : thread,
      ),
    );
    setReplyInputs((prev) => ({ ...prev, [threadId]: '' }));
    setMessage('Reply posted successfully.');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Community"
        title="Discuss & Forum"
        description="Create posts, edit or delete your discussions, and reply inside the student community forum."
        actions={
          <button
            type="button"
            className="btn-primary inline-flex items-center gap-2"
            onClick={() => setShowForm((prev) => !prev)}
          >
            <Plus className="h-4 w-4" />
            {showForm ? 'Close Form' : 'Post Thread'}
          </button>
        }
      />

      <ActionFeedback message={message} tone="info" />

      {showForm ? (
        <SurfaceSection title="Create forum post">
          <div className="grid gap-4">
            <input
              className="input-field"
              placeholder="Post title"
              value={newThreadTitle}
              onChange={(event) => setNewThreadTitle(event.target.value)}
            />
            <textarea
              className="input-field min-h-28"
              placeholder="Write your discussion post..."
              value={newThreadBody}
              onChange={(event) => setNewThreadBody(event.target.value)}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <select className="input-field" value={newThreadCourse} onChange={(event) => setNewThreadCourse(event.target.value)}>
                {courseOptions.filter((item) => item !== 'All').map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <select className="input-field" value={newThreadCollege} onChange={(event) => setNewThreadCollege(event.target.value)}>
                {collegeOptions.filter((item) => item !== 'All').map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn-primary inline-flex items-center gap-2" onClick={addThread}>
                <Send className="h-4 w-4" />
                Post
              </button>
              <button type="button" className="btn-outline" onClick={resetComposer}>
                <X className="h-4 w-4" /> Cancel
              </button>
            </div>
          </div>
        </SurfaceSection>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <select className="input-field" value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)}>
          {courseOptions.map((option) => (
            <option key={option} value={option}>
              {option === 'All' ? 'Filter by course' : option}
            </option>
          ))}
        </select>
        <select className="input-field" value={collegeFilter} onChange={(event) => setCollegeFilter(event.target.value)}>
          {collegeOptions.map((option) => (
            <option key={option} value={option}>
              {option === 'All' ? 'Filter by college' : option}
            </option>
          ))}
        </select>
      </div>

      <SurfaceSection title="Community posts">
        <div className="space-y-4">
          {filteredThreads.map((thread) => {
            const isEditing = editingThreadId === thread.id;
            return (
              <div key={thread.id} className="rounded-xl border border-grayBorder px-4 py-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1">
                    {isEditing ? (
                      <div className="space-y-3">
                        <input
                          className="input-field"
                          value={editingTitle}
                          onChange={(event) => setEditingTitle(event.target.value)}
                        />
                        <textarea
                          className="input-field min-h-24"
                          value={editingBody}
                          onChange={(event) => setEditingBody(event.target.value)}
                        />
                      </div>
                    ) : (
                      <>
                        <p className="font-semibold text-slate-900">{thread.title}</p>
                        <p className="mt-1 text-sm text-slate-500">
                          {thread.filter} | {thread.college}
                        </p>
                      </>
                    )}
                  </div>
                  <div className="text-sm text-slate-600">
                    {thread.replies} replies | {thread.activity}
                  </div>
                </div>

                {!isEditing && thread.comments.length > 0 ? (
                  <div className="mt-3 space-y-2 border-t border-grayBorder/60 pt-3">
                    {thread.comments.map((comment, commentIndex) => (
                      <div key={`${thread.id}-comment-${commentIndex}`} className="flex items-start gap-2 text-sm text-slate-600">
                        <MessageSquare className="mt-0.5 h-4 w-4 text-slate-400" />
                        <span>{comment}</span>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="mt-4 flex flex-wrap gap-2">
                  {isEditing ? (
                    <>
                      <button type="button" className="btn-primary inline-flex items-center gap-2" onClick={() => saveEdit(thread.id)}>
                        <Save className="h-4 w-4" />
                        Save
                      </button>
                      <button type="button" className="btn-outline" onClick={() => setEditingThreadId(null)}>
                        <X className="h-4 w-4" />
                        Cancel
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="rounded-lg border border-grayBorder bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                        onClick={() => startEdit(thread)}
                      >
                        <Edit3 className="mr-2 inline h-4 w-4" />
                        Edit
                      </button>
                      <button
                        type="button"
                        className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                        onClick={() => deleteThread(thread.id)}
                      >
                        <Trash2 className="mr-2 inline h-4 w-4" />
                        Delete
                      </button>
                    </>
                  )}
                </div>

                {!isEditing ? (
                  <div className="mt-4 flex gap-2">
                    <input
                      className="input-field flex-1 text-sm"
                      placeholder="Write a reply..."
                      value={replyInputs[thread.id] || ''}
                      onChange={(event) => setReplyInputs((prev) => ({ ...prev, [thread.id]: event.target.value }))}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter') {
                          addReply(thread.id);
                        }
                      }}
                    />
                    <button type="button" className="btn-primary px-3" onClick={() => addReply(thread.id)}>
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </SurfaceSection>
    </div>
  );
}
