import React, { useEffect, useState } from 'react';
import { Project, Event, OfficeBearer, ClubMember, GalleryItem, EventRegistration, ContactMessage } from '../../types';
import CertificateGenerator from '../CertificateGenerator';
import { 
  BarChart3, 
  Calendar, 
  FolderKanban, 
  Users, 
  Image as ImageIcon, 
  MessageSquare, 
  Plus, 
  Trash2, 
  Edit3, 
  CheckCircle, 
  XCircle, 
  Award, 
  Mail, 
  RefreshCw, 
  Check, 
  X,
  Sliders,
  Eye,
  EyeOff
} from 'lucide-react';

interface AdminProps {
  onLogout?: () => void;
  sections?: Record<string, boolean>;
  onToggleSection?: (sectionKey: string) => void;
}

export default function AdminDashboard({ onLogout, sections = {}, onToggleSection }: AdminProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'events' | 'projects' | 'team' | 'gallery' | 'messages' | 'sections'>('analytics');

  // State collections
  const [events, setEvents] = useState<Event[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [bearers, setBearers] = useState<OfficeBearer[]>([]);
  const [members, setMembers] = useState<ClubMember[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [registrations, setRegistrations] = useState<EventRegistration[]>([]);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);

  // Certificate Modal State
  const [selectedRegCert, setSelectedRegCert] = useState<EventRegistration | null>(null);

  // Modals for Adding / Editing
  const [editingItem, setEditingItem] = useState<{ type: string; data: any } | null>(null);

  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', date: '', type: 'Workshop', description: '', imageUrl: '', location: '' });

  const [showAddProject, setShowAddProject] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', description: '', status: 'Active', category: 'Robotics', fundingAmount: '₹1,50,000', pitchDeckUrl: '#', imageUrl: '', tools: 'ROS2, Python', team: 'Member A, Member B' });

  const [showAddBearer, setShowAddBearer] = useState(false);
  const [newBearer, setNewBearer] = useState({ name: '', role: 'Tech Lead', department: 'ECE', year: '3rd Year', imageUrl: '', linkedinUrl: '', githubUrl: '', email: '' });

  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', role: 'Core Developer', department: 'ECE', year: '2nd Year', domain: 'Robotics', avatarUrl: '' });

  const [showAddGallery, setShowAddGallery] = useState(false);
  const [newGallery, setNewGallery] = useState({ title: '', category: 'Workshops', imageUrl: '', date: 'Jul 2026', description: '' });

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [eRes, pRes, obRes, mRes, gRes, rRes, msgRes] = await Promise.all([
        fetch('/api/events'),
        fetch('/api/projects'),
        fetch('/api/office-bearers'),
        fetch('/api/members'),
        fetch('/api/gallery'),
        fetch('/api/registrations'),
        fetch('/api/contact')
      ]);

      const [e, p, ob, m, g, r, msg] = await Promise.all([
        eRes.json(),
        pRes.json(),
        obRes.json(),
        mRes.json(),
        gRes.json(),
        rRes.json(),
        msgRes.json()
      ]);

      setEvents(e);
      setProjects(p);
      setBearers(ob);
      setMembers(m);
      setGalleryItems(g);
      setRegistrations(r);
      setMessages(msg);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Attendance Toggle Handler
  const toggleAttendance = async (regId: string, currentAttended: boolean) => {
    try {
      await fetch(`/api/registrations/${regId}/attendance`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attended: !currentAttended })
      });
      setRegistrations((prev) =>
        prev.map((r) => (r.id === regId ? { ...r, attended: !currentAttended } : r))
      );
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Handler
  const deleteItem = async (endpoint: string, id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      await fetch(`/api/${endpoint}/${id}`, { method: 'DELETE' });
      fetchAllData();
    } catch (err) {
      console.error(err);
    }
  };

  // Create Handlers
  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEvent)
      });
      if (res.ok) { setShowAddEvent(false); fetchAllData(); }
    } catch (err) { console.error(err); }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...newProject,
        progress: 50,
        tools: typeof newProject.tools === 'string' ? newProject.tools.split(',').map(s => s.trim()) : newProject.tools,
        team: typeof newProject.team === 'string' ? newProject.team.split(',').map(s => s.trim()) : newProject.team
      };
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) { setShowAddProject(false); fetchAllData(); }
    } catch (err) { console.error(err); }
  };

  const handleAddBearer = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/office-bearers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newBearer)
      });
      if (res.ok) { setShowAddBearer(false); fetchAllData(); }
    } catch (err) { console.error(err); }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newMember)
      });
      if (res.ok) { setShowAddMember(false); fetchAllData(); }
    } catch (err) { console.error(err); }
  };

  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newGallery)
      });
      if (res.ok) { setShowAddGallery(false); fetchAllData(); }
    } catch (err) { console.error(err); }
  };

  // Update Item Handler
  const handleUpdateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;
    try {
      const { type, data } = editingItem;
      const res = await fetch(`/api/${type}/${data.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (res.ok) {
        setEditingItem(null);
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Stats Calculations
  const totalRegistrations = registrations.length;
  const totalAttended = registrations.filter(r => r.attended).length;
  const attendanceRate = totalRegistrations > 0 ? Math.round((totalAttended / totalRegistrations) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-950 text-white p-4 sm:p-8">
      
      {/* Admin Top Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-gray-800">
        <div>
          <span className="px-3 py-1 bg-vidyut-purple/20 text-vidyut-purple text-xs font-semibold rounded-full border border-vidyut-purple/30">
            Full Control Center
          </span>
          <h1 className="text-3xl font-extrabold text-white mt-1">
            Vidyut Veda <span className="bg-gradient-to-r from-vidyut-purple to-vidyut-pink bg-clip-text text-transparent">Master Admin Dashboard</span>
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchAllData}
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 border border-gray-800 rounded-xl text-sm font-medium hover:bg-gray-800 transition text-gray-300"
          >
            <RefreshCw className="w-4 h-4 text-vidyut-pink" />
            Refresh Data
          </button>
          
          {onLogout && (
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-rose-500/20 border border-rose-500/40 text-rose-300 rounded-xl text-sm font-bold hover:bg-rose-500/30 transition"
            >
              Log Out Admin
            </button>
          )}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex flex-wrap gap-2 mb-8 border-b border-gray-800 pb-4">
        {[
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          { id: 'events', label: 'Events & Registrations', icon: Calendar },
          { id: 'projects', label: 'Projects Manager', icon: FolderKanban },
          { id: 'team', label: 'Office Bearers & Members', icon: Users },
          { id: 'gallery', label: 'Gallery Manager', icon: ImageIcon },
          { id: 'messages', label: 'Inquiries', icon: MessageSquare },
          { id: 'sections', label: 'Sections Manager', icon: Sliders }
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
                activeTab === tab.id
                  ? 'bg-vidyut-purple text-white shadow-lg shadow-vidyut-purple/20'
                  : 'bg-gray-900/60 text-gray-400 hover:text-white hover:bg-gray-800 border border-gray-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800">
              <div className="text-gray-400 text-xs font-semibold uppercase">Total Event Registrations</div>
              <div className="text-3xl font-extrabold text-white mt-2">{totalRegistrations}</div>
              <div className="text-xs text-emerald-400 mt-1">Across {events.length} active events</div>
            </div>

            <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800">
              <div className="text-gray-400 text-xs font-semibold uppercase">Actual Attendance Rate</div>
              <div className="text-3xl font-extrabold text-vidyut-purple mt-2">{attendanceRate}%</div>
              <div className="text-xs text-gray-400 mt-1">{totalAttended} students verified present</div>
            </div>

            <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800">
              <div className="text-gray-400 text-xs font-semibold uppercase">R&D Projects</div>
              <div className="text-3xl font-extrabold text-vidyut-pink mt-2">{projects.length}</div>
              <div className="text-xs text-gray-400 mt-1">Robotics, EV & Edge AI</div>
            </div>

            <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800">
              <div className="text-gray-400 text-xs font-semibold uppercase">Active Student Council</div>
              <div className="text-3xl font-extrabold text-blue-400 mt-2">{bearers.length + members.length}</div>
              <div className="text-xs text-gray-400 mt-1">Bearers & Core developers</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800">
            <h3 className="text-xl font-bold text-white mb-4">Recent Event Registrations</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-300">
                <thead className="bg-gray-950 text-xs uppercase text-gray-400 border-b border-gray-800">
                  <tr>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">PRN</th>
                    <th className="p-3">Event Title</th>
                    <th className="p-3">Dept / Year</th>
                    <th className="p-3">Attendance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {registrations.slice(0, 5).map((reg) => (
                    <tr key={reg.id}>
                      <td className="p-3 font-semibold text-white">{reg.studentName}</td>
                      <td className="p-3 font-mono text-xs text-gray-400">{reg.prn}</td>
                      <td className="p-3 text-vidyut-purple font-medium">{reg.eventTitle}</td>
                      <td className="p-3 text-xs">{reg.department} ({reg.year})</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-xs font-semibold ${
                          reg.attended ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'
                        }`}>
                          {reg.attended ? 'Attended' : 'Registered'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Events & Registrations */}
      {activeTab === 'events' && (
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">Events & Registrations Manager</h2>
            <button
              onClick={() => setShowAddEvent(true)}
              className="flex items-center gap-2 px-4 py-2 bg-vidyut-purple hover:bg-vidyut-purple/80 text-white font-bold rounded-xl text-sm transition"
            >
              <Plus className="w-4 h-4" /> Add Event
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800">
            <h3 className="text-lg font-bold text-white mb-4">Master Registration List & Attendance Marking</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-300">
                <thead className="bg-gray-950 text-xs uppercase text-gray-400 border-b border-gray-800">
                  <tr>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">PRN & Email</th>
                    <th className="p-3">Event</th>
                    <th className="p-3">Mark Attendance</th>
                    <th className="p-3">Certificate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {registrations.map((reg) => (
                    <tr key={reg.id}>
                      <td className="p-3">
                        <div className="font-bold text-white">{reg.studentName}</div>
                        <div className="text-xs text-gray-400">{reg.department}</div>
                      </td>
                      <td className="p-3">
                        <div className="font-mono text-xs text-vidyut-pink">{reg.prn}</div>
                        <div className="text-xs text-gray-400">{reg.studentEmail}</div>
                      </td>
                      <td className="p-3 text-xs text-gray-300 max-w-xs">{reg.eventTitle}</td>
                      <td className="p-3">
                        <button
                          onClick={() => toggleAttendance(reg.id, reg.attended)}
                          className={`px-3 py-1 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                            reg.attended 
                              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                              : 'bg-gray-800 text-gray-400 hover:text-white border border-gray-700'
                          }`}
                        >
                          {reg.attended ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />}
                          {reg.attended ? 'Present' : 'Mark Present'}
                        </button>
                      </td>
                      <td className="p-3">
                        {reg.attended ? (
                          <button
                            onClick={() => setSelectedRegCert(reg)}
                            className="px-3 py-1 rounded-lg bg-vidyut-purple/20 text-vidyut-purple hover:bg-vidyut-purple/40 text-xs font-bold flex items-center gap-1 transition"
                          >
                            <Award className="w-3.5 h-3.5" /> Generate / Print
                          </button>
                        ) : (
                          <span className="text-xs text-gray-500 italic">Requires Attendance</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((ev) => (
              <div key={ev.id} className="p-5 bg-gray-900 rounded-xl border border-gray-800 relative">
                <div className="absolute top-3 right-3 flex gap-1">
                  <button
                    onClick={() => setEditingItem({ type: 'events', data: { ...ev } })}
                    className="p-1.5 rounded-lg bg-vidyut-purple/20 text-vidyut-purple hover:bg-vidyut-purple/40 transition"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteItem('events', ev.id)}
                    className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <img src={ev.imageUrl} alt={ev.title} className="w-full h-36 object-cover rounded-lg mb-3" />
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-vidyut-purple/20 text-vidyut-purple">{ev.type}</span>
                <h4 className="font-bold text-white text-base mt-1">{ev.title}</h4>
                <p className="text-xs text-gray-400 mt-1">{ev.date} • {ev.location}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Projects */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">R&D Projects Manager</h2>
            <button
              onClick={() => setShowAddProject(true)}
              className="flex items-center gap-2 px-4 py-2 bg-vidyut-purple hover:bg-vidyut-purple/80 text-white font-bold rounded-xl text-sm transition"
            >
              <Plus className="w-4 h-4" /> Add Project
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <div key={proj.id} className="p-5 bg-gray-900 rounded-xl border border-gray-800 relative">
                <div className="absolute top-3 right-3 flex gap-1">
                  <button
                    onClick={() => setEditingItem({ type: 'projects', data: { ...proj } })}
                    className="p-1.5 rounded-lg bg-vidyut-purple/20 text-vidyut-purple hover:bg-vidyut-purple/40 transition"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => deleteItem('projects', proj.id)}
                    className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <img src={proj.imageUrl} alt={proj.title} className="w-full h-36 object-cover rounded-lg mb-3" />
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="px-2 py-0.5 rounded bg-vidyut-pink/20 text-vidyut-pink font-semibold">{proj.category}</span>
                  <span className="text-emerald-400 font-bold">{proj.fundingAmount}</span>
                </div>
                <h4 className="font-bold text-white text-base">{proj.title}</h4>
                <p className="text-xs text-gray-400 mt-1 line-clamp-2">{proj.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Team (Office Bearers & Members) */}
      {activeTab === 'team' && (
        <div className="space-y-10">
          
          {/* Office Bearers Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Office Bearers Council</h3>
              <button
                onClick={() => setShowAddBearer(true)}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-vidyut-purple hover:bg-vidyut-purple/80 text-white font-bold rounded-xl text-xs transition"
              >
                <Plus className="w-4 h-4" /> Add Office Bearer
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {bearers.map((b) => (
                <div key={b.id} className="p-4 bg-gray-900 rounded-xl border border-gray-800 text-center relative">
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button onClick={() => setEditingItem({ type: 'office-bearers', data: { ...b } })} className="p-1 rounded bg-vidyut-purple/20 text-vidyut-purple">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => deleteItem('office-bearers', b.id)} className="p-1 rounded bg-rose-500/20 text-rose-400">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <img src={b.imageUrl} alt={b.name} className="w-20 h-20 rounded-full object-cover mx-auto mb-2 border border-vidyut-purple" />
                  <h4 className="font-bold text-white text-sm">{b.name}</h4>
                  <p className="text-xs text-vidyut-purple font-semibold">{b.role}</p>
                  <p className="text-[11px] text-gray-400 mt-1">{b.department} ({b.year})</p>
                </div>
              ))}
            </div>
          </div>

          {/* Members Section */}
          <div className="space-y-4 pt-6 border-t border-gray-800">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-white">Club Members Directory</h3>
              <button
                onClick={() => setShowAddMember(true)}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-vidyut-pink hover:bg-vidyut-pink/80 text-white font-bold rounded-xl text-xs transition"
              >
                <Plus className="w-4 h-4" /> Add Club Member
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {members.map((m) => (
                <div key={m.id} className="p-4 bg-gray-900 rounded-xl border border-gray-800 relative">
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button onClick={() => setEditingItem({ type: 'members', data: { ...m } })} className="p-1 rounded bg-vidyut-purple/20 text-vidyut-purple">
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => deleteItem('members', m.id)} className="p-1 rounded bg-rose-500/20 text-rose-400">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center gap-3 mb-2">
                    <img src={m.avatarUrl} alt={m.name} className="w-12 h-12 rounded-full object-cover border border-gray-700" />
                    <div>
                      <h4 className="font-bold text-white text-sm">{m.name}</h4>
                      <p className="text-xs text-vidyut-pink">{m.role}</p>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400">{m.department} • {m.domain}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Tab 5: Gallery */}
      {activeTab === 'gallery' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">Gallery Photos Manager</h2>
            <button
              onClick={() => setShowAddGallery(true)}
              className="flex items-center gap-2 px-4 py-2 bg-vidyut-purple hover:bg-vidyut-purple/80 text-white font-bold rounded-xl text-sm transition"
            >
              <Plus className="w-4 h-4" /> Add Photo
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {galleryItems.map((g) => (
              <div key={g.id} className="p-4 bg-gray-900 rounded-xl border border-gray-800 relative">
                <div className="absolute top-2 right-2 flex gap-1">
                  <button onClick={() => setEditingItem({ type: 'gallery', data: { ...g } })} className="p-1 rounded bg-vidyut-purple/20 text-vidyut-purple">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => deleteItem('gallery', g.id)} className="p-1 rounded bg-rose-500/20 text-rose-400">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <img src={g.imageUrl} alt={g.title} className="w-full h-32 object-cover rounded-lg mb-2" />
                <span className="text-[10px] font-bold px-2 py-0.5 bg-vidyut-purple/20 text-vidyut-purple rounded">{g.category} • {g.date}</span>
                <h4 className="font-bold text-white text-sm mt-1">{g.title}</h4>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 6: Messages */}
      {activeTab === 'messages' && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white">Contact & Inquiry Messages</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {messages.map((msg) => (
              <div key={msg.id} className="p-6 bg-gray-900 rounded-2xl border border-gray-800 relative">
                <button
                  onClick={() => deleteItem('contact', msg.id)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="text-xs text-vidyut-pink font-mono mb-1">{msg.createdAt}</div>
                <h4 className="text-lg font-bold text-white">{msg.subject}</h4>
                <p className="text-xs text-gray-400 mt-0.5">From: <strong>{msg.name}</strong> ({msg.email})</p>
                <p className="text-sm text-gray-300 mt-3 p-3 bg-gray-950 rounded-xl border border-gray-800 leading-relaxed">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 7: Sections Manager */}
      {activeTab === 'sections' && (
        <div className="space-y-6 max-w-3xl">
          <div>
            <h2 className="text-2xl font-bold text-white">Website Sections Visibility Manager</h2>
            <p className="text-sm text-gray-400 mt-1">Enable, disable, or delete sections from displaying on the public website.</p>
          </div>

          <div className="space-y-4">
            {[
              { key: 'hero', title: 'Hero / Header Section', desc: 'Main landing banner with call-to-action buttons' },
              { key: 'about', title: 'About Vidyut Veda', desc: 'Vision, Mission, Domains, and Department metrics' },
              { key: 'officeBearers', title: 'Office Bearers Council', desc: 'President, Vice President, and Domain Leads' },
              { key: 'members', title: 'Members Directory', desc: 'Active student developers and team list' },
              { key: 'events', title: 'Events & Registration', desc: 'Workshop, Hackathon, and Seminar showcase' },
              { key: 'projects', title: 'R&D Projects Hub', desc: 'Hardware projects, grants, and progress bars' },
              { key: 'gallery', title: 'Photo & Video Gallery', desc: 'Event highlights and expos lightbox' },
              { key: 'progress', title: 'Progress & Bounties', desc: 'Tech milestones and open bounties' },
              { key: 'quiz', title: 'AI Quiz Section', desc: 'Interactive quiz generator' },
              { key: 'contact', title: 'Contact Us Section', desc: 'Inquiry form and campus map' }
            ].map((sec) => {
              const isVisible = sections[sec.key] !== false;
              return (
                <div key={sec.key} className="p-5 bg-gray-900 rounded-2xl border border-gray-800 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-white text-base flex items-center gap-2">
                      {sec.title}
                    </h4>
                    <p className="text-xs text-gray-400 mt-0.5">{sec.desc}</p>
                  </div>

                  <button
                    onClick={() => onToggleSection && onToggleSection(sec.key)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition ${
                      isVisible 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' 
                        : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                    }`}
                  >
                    {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    {isVisible ? 'Section Enabled' : 'Section Disabled (Hidden)'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Certificate Modal */}
      {selectedRegCert && (
        <CertificateGenerator
          registration={selectedRegCert}
          onClose={() => setSelectedRegCert(null)}
        />
      )}

      {/* Universal Edit Item Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleUpdateItem} className="max-w-md w-full bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-4">
            <h3 className="text-xl font-bold text-white capitalize">Edit {editingItem.type.replace('-', ' ')}</h3>
            
            {editingItem.data.title !== undefined && (
              <input
                type="text"
                value={editingItem.data.title}
                onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, title: e.target.value } })}
                placeholder="Title"
                className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
              />
            )}

            {editingItem.data.name !== undefined && (
              <input
                type="text"
                value={editingItem.data.name}
                onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, name: e.target.value } })}
                placeholder="Name"
                className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
              />
            )}

            {editingItem.data.role !== undefined && (
              <input
                type="text"
                value={editingItem.data.role}
                onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, role: e.target.value } })}
                placeholder="Role"
                className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
              />
            )}

            {editingItem.data.department !== undefined && (
              <input
                type="text"
                value={editingItem.data.department}
                onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, department: e.target.value } })}
                placeholder="Department"
                className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
              />
            )}

            {editingItem.data.imageUrl !== undefined && (
              <input
                type="text"
                value={editingItem.data.imageUrl}
                onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, imageUrl: e.target.value } })}
                placeholder="Image URL"
                className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
              />
            )}

            {editingItem.data.description !== undefined && (
              <textarea
                rows={3}
                value={editingItem.data.description}
                onChange={(e) => setEditingItem({ ...editingItem, data: { ...editingItem.data, description: e.target.value } })}
                placeholder="Description"
                className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white resize-none"
              ></textarea>
            )}

            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setEditingItem(null)} className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl text-sm">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-vidyut-purple text-white font-bold rounded-xl text-sm">Save Changes</button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Add Bearer */}
      {showAddBearer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleAddBearer} className="max-w-md w-full bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-4">
            <h3 className="text-xl font-bold text-white">Add Office Bearer</h3>
            <input type="text" placeholder="Full Name" required value={newBearer.name} onChange={(e) => setNewBearer({ ...newBearer, name: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Role (e.g. Vice President)" required value={newBearer.role} onChange={(e) => setNewBearer({ ...newBearer, role: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Department" required value={newBearer.department} onChange={(e) => setNewBearer({ ...newBearer, department: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Year (e.g. Final Year)" required value={newBearer.year} onChange={(e) => setNewBearer({ ...newBearer, year: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="url" placeholder="Photo URL" required value={newBearer.imageUrl} onChange={(e) => setNewBearer({ ...newBearer, imageUrl: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setShowAddBearer(false)} className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl text-sm">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-vidyut-purple text-white font-bold rounded-xl text-sm">Save Bearer</button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Add Member */}
      {showAddMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleAddMember} className="max-w-md w-full bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-4">
            <h3 className="text-xl font-bold text-white">Add Club Member</h3>
            <input type="text" placeholder="Full Name" required value={newMember.name} onChange={(e) => setNewMember({ ...newMember, name: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Role (e.g. Core Hardware Dev)" required value={newMember.role} onChange={(e) => setNewMember({ ...newMember, role: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Department" required value={newMember.department} onChange={(e) => setNewMember({ ...newMember, department: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Domain (Robotics, AI, EV)" required value={newMember.domain} onChange={(e) => setNewMember({ ...newMember, domain: e.target.value as any })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="url" placeholder="Avatar Photo URL" required value={newMember.avatarUrl} onChange={(e) => setNewMember({ ...newMember, avatarUrl: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setShowAddMember(false)} className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl text-sm">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-vidyut-purple text-white font-bold rounded-xl text-sm">Save Member</button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Add Gallery */}
      {showAddGallery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleAddGallery} className="max-w-md w-full bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-4">
            <h3 className="text-xl font-bold text-white">Add Gallery Photo</h3>
            <input type="text" placeholder="Title" required value={newGallery.title} onChange={(e) => setNewGallery({ ...newGallery, title: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Category (Workshops, Expos)" required value={newGallery.category} onChange={(e) => setNewGallery({ ...newGallery, category: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="url" placeholder="Image URL" required value={newGallery.imageUrl} onChange={(e) => setNewGallery({ ...newGallery, imageUrl: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <textarea placeholder="Description" required rows={3} value={newGallery.description} onChange={(e) => setNewGallery({ ...newGallery, description: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"></textarea>
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setShowAddGallery(false)} className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl text-sm">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-vidyut-purple text-white font-bold rounded-xl text-sm">Save Photo</button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Add Event */}
      {showAddEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleAddEvent} className="max-w-md w-full bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-4">
            <h3 className="text-xl font-bold text-white">Add New Event</h3>
            <input type="text" placeholder="Event Title" required value={newEvent.title} onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Date (e.g. Sept 15, 2026)" required value={newEvent.date} onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Location" value={newEvent.location} onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="url" placeholder="Image URL" required value={newEvent.imageUrl} onChange={(e) => setNewEvent({ ...newEvent, imageUrl: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <textarea placeholder="Event Description" required rows={3} value={newEvent.description} onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"></textarea>
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setShowAddEvent(false)} className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl text-sm">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-vidyut-purple text-white font-bold rounded-xl text-sm">Create Event</button>
            </div>
          </form>
        </div>
      )}

      {/* Modal: Add Project */}
      {showAddProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleAddProject} className="max-w-md w-full bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-4">
            <h3 className="text-xl font-bold text-white">Add New R&D Project</h3>
            <input type="text" placeholder="Project Title" required value={newProject.title} onChange={(e) => setNewProject({ ...newProject, title: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="text" placeholder="Funding Amount (e.g. ₹2,00,000)" value={newProject.fundingAmount} onChange={(e) => setNewProject({ ...newProject, fundingAmount: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <input type="url" placeholder="Image URL" required value={newProject.imageUrl} onChange={(e) => setNewProject({ ...newProject, imageUrl: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white" />
            <textarea placeholder="Project Description" required rows={3} value={newProject.description} onChange={(e) => setNewProject({ ...newProject, description: e.target.value })} className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"></textarea>
            <div className="flex gap-2 justify-end pt-2">
              <button type="button" onClick={() => setShowAddProject(false)} className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl text-sm">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-vidyut-purple text-white font-bold rounded-xl text-sm">Save Project</button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}
