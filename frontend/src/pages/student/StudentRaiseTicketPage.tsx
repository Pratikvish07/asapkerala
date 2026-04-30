import { useState } from 'react';
import { Edit3, LifeBuoy, Plus, Save, Send, Trash2, X } from 'lucide-react';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';

type Ticket = {
  id: string;
  subject: string;
  category: string;
  priority: 'Low' | 'Medium' | 'High';
  description: string;
  status: 'Open' | 'In Progress' | 'Closed';
};

const starterTickets: Ticket[] = [
  {
    id: 'TCK-1001',
    subject: 'Unable to access recorded session',
    category: 'LMS Support',
    priority: 'High',
    description: 'The recorded class link for my purchased course is not opening from the dashboard.',
    status: 'Open',
  },
  {
    id: 'TCK-1002',
    subject: 'Need invoice for course payment',
    category: 'Payment Support',
    priority: 'Medium',
    description: 'Please share the downloadable invoice for the latest course purchase under payment history.',
    status: 'In Progress',
  },
];

const categories = ['LMS Support', 'Payment Support', 'Assignment Support', 'Certificate Support', 'Technical Issue'];

export function StudentRaiseTicketPage() {
  const [tickets, setTickets] = useState<Ticket[]>(starterTickets);
  const [message, setMessage] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [priority, setPriority] = useState<Ticket['priority']>('Medium');
  const [description, setDescription] = useState('');

  const resetForm = () => {
    setSubject('');
    setCategory(categories[0]);
    setPriority('Medium');
    setDescription('');
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = () => {
    if (!subject.trim() || !description.trim()) {
      setMessage('Please enter both ticket subject and description.');
      return;
    }

    if (editingId) {
      setTickets((prev) =>
        prev.map((ticket) =>
          ticket.id === editingId
            ? { ...ticket, subject: subject.trim(), category, priority, description: description.trim() }
            : ticket,
        ),
      );
      setMessage('Ticket updated successfully.');
    } else {
      setTickets((prev) => [
        {
          id: `TCK-${Date.now()}`,
          subject: subject.trim(),
          category,
          priority,
          description: description.trim(),
          status: 'Open',
        },
        ...prev,
      ]);
      setMessage('Support ticket created successfully.');
    }

    resetForm();
  };

  const handleEdit = (ticket: Ticket) => {
    setEditingId(ticket.id);
    setSubject(ticket.subject);
    setCategory(ticket.category);
    setPriority(ticket.priority);
    setDescription(ticket.description);
    setShowForm(true);
    setMessage('');
  };

  const handleDelete = (id: string) => {
    setTickets((prev) => prev.filter((ticket) => ticket.id !== id));
    if (editingId === id) {
      resetForm();
    }
    setMessage('Ticket deleted successfully.');
  };

  const updateStatus = (id: string, status: Ticket['status']) => {
    setTickets((prev) => prev.map((ticket) => (ticket.id === id ? { ...ticket, status } : ticket)));
    setMessage(`Ticket marked as ${status}.`);
  };

  const badgeTone = (status: Ticket['status']) => {
    if (status === 'Closed') return 'bg-emerald-50 text-emerald-700';
    if (status === 'In Progress') return 'bg-amber-50 text-amber-700';
    return 'bg-blue-50 text-blue-700';
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Support"
        title="Raise A Ticket"
        description="Create and manage support tickets for LMS access, payments, certificates, assignments, and technical issues."
        actions={
          <button
            type="button"
            className="btn-primary inline-flex items-center gap-2"
            onClick={() => setShowForm((prev) => !prev)}
          >
            <Plus className="h-4 w-4" />
            {showForm ? 'Close Form' : 'New Ticket'}
          </button>
        }
      />

      <ActionFeedback message={message} tone="info" />

      {showForm ? (
        <SurfaceSection title={editingId ? 'Edit ticket' : 'Create support ticket'}>
          <div className="grid gap-4">
            <input
              className="input-field"
              placeholder="Ticket subject"
              value={subject}
              onChange={(event) => setSubject(event.target.value)}
            />
            <div className="grid gap-4 md:grid-cols-2">
              <select className="input-field" value={category} onChange={(event) => setCategory(event.target.value)}>
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              <select className="input-field" value={priority} onChange={(event) => setPriority(event.target.value as Ticket['priority'])}>
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>
            </div>
            <textarea
              className="input-field min-h-28"
              placeholder="Describe the issue..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
            />
            <div className="flex flex-wrap gap-3">
              <button type="button" className="btn-primary inline-flex items-center gap-2" onClick={handleSubmit}>
                {editingId ? <Save className="h-4 w-4" /> : <Send className="h-4 w-4" />}
                {editingId ? 'Save Ticket' : 'Submit Ticket'}
              </button>
              <button type="button" className="btn-outline" onClick={resetForm}>
                <X className="h-4 w-4" /> Cancel
              </button>
            </div>
          </div>
        </SurfaceSection>
      ) : null}

      <SurfaceSection title="Ticket list">
        <div className="space-y-4">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="rounded-xl border border-grayBorder p-4">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-semibold text-slate-900">{ticket.subject}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {ticket.category} | {ticket.priority} Priority | {ticket.id}
                  </p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${badgeTone(ticket.status)}`}>
                  {ticket.status}
                </span>
              </div>

              <div className="mt-4 flex items-start gap-2 text-sm leading-6 text-slate-600">
                <LifeBuoy className="mt-0.5 h-4 w-4 text-slate-400" />
                <span>{ticket.description}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="rounded-lg border border-grayBorder bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  onClick={() => handleEdit(ticket)}
                >
                  <Edit3 className="mr-2 inline h-4 w-4" />
                  Edit
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                  onClick={() => handleDelete(ticket.id)}
                >
                  <Trash2 className="mr-2 inline h-4 w-4" />
                  Delete
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700 hover:bg-amber-100"
                  onClick={() => updateStatus(ticket.id, 'In Progress')}
                >
                  Mark In Progress
                </button>
                <button
                  type="button"
                  className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700 hover:bg-emerald-100"
                  onClick={() => updateStatus(ticket.id, 'Closed')}
                >
                  Close Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      </SurfaceSection>
    </div>
  );
}
