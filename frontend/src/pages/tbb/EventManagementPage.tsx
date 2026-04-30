import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CalendarDays,
  Edit3,
  ImageIcon,
  MapPin,
  Plus,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { PageHeader, StatCard } from '../../components/ui';
import {
  loadAdminEvents,
  saveAdminEvents,
  type AdminEventRecord,
} from '../../data/adminContentStore';

const emptyForm: Omit<AdminEventRecord, 'id'> = {
  topic: '',
  description: '',
  price: '',
  imageUrl: '',
  date: '',
  time: '',
  location: '',
  type: 'Workshop',
  status: 'Registration Open',
};

function generateId() {
  return `EVT-${Math.floor(3000 + Math.random() * 9000)}`;
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(new Error('Failed to read selected image.'));
    reader.readAsDataURL(file);
  });
}

export function EventManagementPage() {
  const [events, setEvents] = useState<AdminEventRecord[]>(loadAdminEvents);
  const [form, setForm] = useState({ ...emptyForm });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    saveAdminEvents(events);
  }, [events]);

  const filteredEvents = events.filter((event) => {
    const q = search.toLowerCase();
    return (
      event.topic.toLowerCase().includes(q) ||
      event.location.toLowerCase().includes(q) ||
      event.type.toLowerCase().includes(q)
    );
  });

  const updateField = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const imageUrl = await readFileAsDataUrl(file);
      updateField('imageUrl', imageUrl);
      setMessage(`Image selected for ${editingId ? 'event update' : 'new event'}.`);
    } catch {
      setMessage('Could not read the selected image. Please try another file.');
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!form.topic.trim() || !form.description.trim() || !form.price.trim() || !form.imageUrl.trim()) {
      setMessage('Please fill event topic, description, price, and image before publishing.');
      return;
    }

    if (editingId) {
      setEvents((prev) => prev.map((item) => (item.id === editingId ? { ...item, ...form } : item)));
      setMessage('Event updated successfully on the website.');
      setEditingId(null);
    } else {
      setEvents((prev) => [{ id: generateId(), ...form }, ...prev]);
      setMessage('Event created successfully and shown on the website.');
    }

    setForm({ ...emptyForm });
  };

  const handleEdit = (event: AdminEventRecord) => {
    setEditingId(event.id);
    setForm({
      topic: event.topic,
      description: event.description,
      price: event.price,
      imageUrl: event.imageUrl,
      date: event.date,
      time: event.time,
      location: event.location,
      type: event.type,
      status: event.status,
    });
    setMessage('');
  };

  const handleDelete = (id: string) => {
    if (!window.confirm('Delete this event from admin and website?')) {
      return;
    }

    setEvents((prev) => prev.filter((event) => event.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setForm({ ...emptyForm });
    }
    setMessage('Event deleted successfully.');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setForm({ ...emptyForm });
    setMessage('');
  };

  const openCount = events.filter((event) => event.status === 'Registration Open').length;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning Management"
        title="Event Management"
        description="Create public events with image, topic, description, and price. Published events appear on the website immediately."
      />

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Total events" value={String(events.length)} />
        <StatCard label="Registration open" value={String(openCount)} tone="accent" />
        <StatCard label="With posters" value={String(events.filter((event) => Boolean(event.imageUrl)).length)} />
        <StatCard label="Website visible" value={String(events.length)} />
      </div>

      <section className="card-premium p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
            {editingId ? <Edit3 className="h-5 w-5" /> : <CalendarDays className="h-5 w-5" />}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{editingId ? 'Edit Event' : 'Create Event'}</h3>
            <p className="text-xs text-slate-500">TBB admin can upload an event poster and publish it directly on the website.</p>
          </div>
        </div>

        {message ? (
          <div className="mt-4 rounded-lg border border-primary-200 bg-primary-50 px-4 py-3 text-sm text-primary-700">
            {message}
          </div>
        ) : null}

        <form className="mt-5 grid gap-5 sm:grid-cols-2" onSubmit={handleSubmit}>
          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Event topic *</label>
            <input
              className="input-field"
              value={form.topic}
              onChange={(e) => updateField('topic', e.target.value)}
              placeholder="Career Fair 2026"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Event price *</label>
            <input
              className="input-field"
              value={form.price}
              onChange={(e) => updateField('price', e.target.value)}
              placeholder="Free or Rs. 499"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Event description *</label>
            <textarea
              className="input-field min-h-24"
              value={form.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="Describe the event for the public website..."
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Event date</label>
            <input
              className="input-field"
              value={form.date}
              onChange={(e) => updateField('date', e.target.value)}
              placeholder="12 May 2026"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Event time</label>
            <input
              className="input-field"
              value={form.time}
              onChange={(e) => updateField('time', e.target.value)}
              placeholder="10:00 AM - 4:00 PM"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="input-field pl-10"
                value={form.location}
                onChange={(e) => updateField('location', e.target.value)}
                placeholder="Thiruvananthapuram Skill Park"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Event type</label>
            <select className="input-field" value={form.type} onChange={(e) => updateField('type', e.target.value)}>
              <option>Workshop</option>
              <option>Career Fair</option>
              <option>Competition</option>
              <option>Networking</option>
              <option>Campus Event</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Event status</label>
            <select
              className="input-field"
              value={form.status}
              onChange={(e) => updateField('status', e.target.value as AdminEventRecord['status'])}
            >
              <option>Registration Open</option>
              <option>Limited Seats</option>
              <option>Coming Soon</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-slate-700">Upload event image *</label>
            <input className="input-field py-2.5" type="file" accept="image/*" onChange={handleImageChange} />
          </div>

          <div className="sm:col-span-2">
            <label className="mb-2 block text-sm font-semibold text-slate-700">Poster preview</label>
            {form.imageUrl ? (
              <img src={form.imageUrl} alt={form.topic || 'Event preview'} className="h-48 w-full rounded-xl object-cover" />
            ) : (
              <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-grayBorder bg-slate-50 text-sm text-slate-500">
                <ImageIcon className="mr-2 h-4 w-4" />
                Upload an image to preview the website poster
              </div>
            )}
          </div>

          <div className="sm:col-span-2 flex flex-wrap gap-3">
            <button type="submit" className="btn-primary inline-flex items-center gap-2">
              {editingId ? <Save className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {editingId ? 'Update Event' : 'Publish Event'}
            </button>
            {editingId ? (
              <button type="button" className="btn-outline" onClick={cancelEdit}>
                <X className="h-4 w-4" /> Cancel
              </button>
            ) : null}
          </div>
        </form>
      </section>

      <section className="card-premium p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900">Published Events</h3>
            <p className="text-xs text-slate-500">These entries are shown in the public website events section.</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search events..."
            />
          </div>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {filteredEvents.map((event) => (
            <article key={event.id} className="overflow-hidden rounded-2xl border border-grayBorder bg-white">
              <img src={event.imageUrl} alt={event.topic} className="h-48 w-full object-cover" />
              <div className="p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700">{event.status}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{event.type}</span>
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">{event.price}</span>
                </div>
                <h4 className="mt-3 text-lg font-bold text-slate-900">{event.topic}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-600">{event.description}</p>
                <div className="mt-4 space-y-1 text-sm text-slate-500">
                  <p>{event.date || 'Date to be announced'}</p>
                  <p>{event.time || 'Time to be announced'}</p>
                  <p>{event.location || 'Location to be announced'}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(event)}
                    className="inline-flex items-center gap-1 rounded-lg border border-grayBorder px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    <Edit3 className="h-3 w-3" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(event.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600"
                  >
                    <Trash2 className="h-3 w-3" /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filteredEvents.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-grayBorder px-4 py-8 text-center text-sm text-slate-500">
            No events match the current search.
          </div>
        ) : null}
      </section>
    </div>
  );
}
