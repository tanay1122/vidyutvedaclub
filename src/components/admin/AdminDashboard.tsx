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
  CheckCircle, 
  XCircle, 
  Award, 
  Mail, 
  RefreshCw, 
  Check, 
  X,
  FileSpreadsheet
} from 'lucide-react';

interface AdminProps {
  onLogout?: () => void;
}

export default function AdminDashboard({ onLogout }: AdminProps) {
  const [activeTab, setActiveTab] = useState<'analytics' | 'events' | 'projects' | 'team' | 'gallery' | 'messages'>('analytics');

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

  // Modal Forms State
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({ title: '', date: '', type: 'Workshop', description: '', imageUrl: '', location: '' });

  const [showAddProject, setShowAddProject] = useState(false);
  const [newProject, setNewProject] = useState({ title: '', description: '', status: 'Active', category: 'Robotics', fundingAmount: '₹1,50,000', pitchDeckUrl: '#', imageUrl: '', tools: 'ROS2, Python', team: 'Member A, Member B' });

  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', role: 'Core Developer', department: 'ECE', year: '3rd Year', domain: 'Robotics', avatarUrl: '' });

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

  // Create Event Handler
  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEvent)
      });
      if (res.ok) {
        setShowAddEvent(false);
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Create Project Handler
  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...newProject,
        progress: 50,
        tools: newProject.tools.split(',').map(s => s.trim()),
        team: newProject.team.split(',').map(s => s.trim())
      };
      const res = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setShowAddProject(false);
        fetchAllData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete Handlers
  const deleteItem = async (endpoint: string, id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    try {
      await fetch(`/api/${endpoint}/${id}`, { method: 'DELETE' });
      fetchAllData();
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
            Control Center
          </span>
          <h1 className="text-3xl font-extrabold text-white mt-1">
            Vidyut Veda <span className="bg-gradient-to-r from-vidyut-purple to-vidyut-pink bg-clip-text text-transparent">Admin Dashboard</span>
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
          { id: 'messages', label: 'Inquiries', icon: MessageSquare }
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

      {/* Tab 1: Analytics Overview */}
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

          {/* Quick Recent Registrations Table */}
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
              <Plus className="w-4 h-4" /> Add New Event
            </button>
          </div>

          {/* Registrations List */}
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

          {/* Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((ev) => (
              <div key={ev.id} className="p-5 bg-gray-900 rounded-xl border border-gray-800 relative">
                <button
                  onClick={() => deleteItem('events', ev.id)}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <img src={ev.imageUrl} alt={ev.title} className="w-full h-36 object-cover rounded-lg mb-3" />
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-vidyut-purple/20 text-vidyut-purple">{ev.type}</span>
                <h4 className="font-bold text-white text-base mt-1">{ev.title}</h4>
                <p className="text-xs text-gray-400 mt-1">{ev.date} • {ev.location}</p>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* Tab 3: Projects CRUD */}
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
                <button
                  onClick={() => deleteItem('projects', proj.id)}
                  className="absolute top-3 right-3 p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500/40 transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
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

      {/* Certificate Modal */}
      {selectedRegCert && (
        <CertificateGenerator
          registration={selectedRegCert}
          onClose={() => setSelectedRegCert(null)}
        />
      )}

      {/* Modal: Add Event */}
      {showAddEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <form onSubmit={handleAddEvent} className="max-w-md w-full bg-gray-900 p-6 rounded-2xl border border-gray-800 space-y-4">
            <h3 className="text-xl font-bold text-white">Add New Event</h3>
            <input
              type="text"
              placeholder="Event Title"
              required
              value={newEvent.title}
              onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
              className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
            />
            <input
              type="text"
              placeholder="Date (e.g. Sept 15, 2026)"
              required
              value={newEvent.date}
              onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
              className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
            />
            <input
              type="text"
              placeholder="Location (e.g. Main Auditorium)"
              value={newEvent.location}
              onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
              className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
            />
            <input
              type="url"
              placeholder="Image URL"
              required
              value={newEvent.imageUrl}
              onChange={(e) => setNewEvent({ ...newEvent, imageUrl: e.target.value })}
              className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
            />
            <textarea
              placeholder="Event Description"
              required
              rows={3}
              value={newEvent.description}
              onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
              className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
            ></textarea>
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
            <input
              type="text"
              placeholder="Project Title"
              required
              value={newProject.title}
              onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
              className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
            />
            <input
              type="text"
              placeholder="Funding Amount (e.g. ₹2,00,000)"
              value={newProject.fundingAmount}
              onChange={(e) => setNewProject({ ...newProject, fundingAmount: e.target.value })}
              className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
            />
            <input
              type="url"
              placeholder="Image URL"
              required
              value={newProject.imageUrl}
              onChange={(e) => setNewProject({ ...newProject, imageUrl: e.target.value })}
              className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
            />
            <textarea
              placeholder="Project Description"
              required
              rows={3}
              value={newProject.description}
              onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
              className="w-full p-2.5 bg-gray-950 border border-gray-800 rounded-xl text-sm text-white"
            ></textarea>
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
