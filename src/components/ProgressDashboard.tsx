import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  orderBy
} from 'firebase/firestore';
import { db, auth } from '../lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { CheckCircle2, Circle, Plus, Trash2, Milestone, Loader2 } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  status: string;
  category: string;
  progress: number;
  ownerId: string;
}

interface ProjectMilestone {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  ownerId: string;
}

export default function ProgressDashboard() {
  const [user, setUser] = useState(auth.currentUser);
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [milestones, setMilestones] = useState<ProjectMilestone[]>([]);
  
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [isAddingMilestone, setIsAddingMilestone] = useState(false);
  
  const [newProjectTitle, setNewProjectTitle] = useState('');
  const [newProjectDesc, setNewProjectDesc] = useState('');
  
  const [newMilestoneTitle, setNewMilestoneTitle] = useState('');
  const [newMilestoneDesc, setNewMilestoneDesc] = useState('');
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      if (!currentUser) {
        setProjects([]);
        setMilestones([]);
        setSelectedProjectId(null);
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    
    const q = query(
      collection(db, 'projects'), 
      where('ownerId', '==', user.uid)
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const projs: Project[] = [];
      snapshot.forEach((doc) => {
        projs.push({ id: doc.id, ...doc.data() } as Project);
      });
      setProjects(projs);
      setLoading(false);
      if (projs.length > 0 && !selectedProjectId) {
        setSelectedProjectId(projs[0].id);
      } else if (projs.length === 0) {
        setSelectedProjectId(null);
      }
    }, (error) => {
      console.error("Error fetching projects:", error);
      setLoading(false);
    });
    
    return () => unsubscribe();
  }, [user]);

  useEffect(() => {
    if (!user || !selectedProjectId) {
      setMilestones([]);
      return;
    }
    
    const q = query(
      collection(db, `projects/${selectedProjectId}/milestones`),
      where('ownerId', '==', user.uid)
      // orderBy('createdAt', 'asc') // Might require an index, skipping to avoid errors
    );
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const mlist: ProjectMilestone[] = [];
      snapshot.forEach((doc) => {
        mlist.push({ id: doc.id, ...doc.data() } as ProjectMilestone);
      });
      // Sort in memory by createdAt roughly or by completed
      mlist.sort((a, b) => Number(a.completed) - Number(b.completed));
      setMilestones(mlist);
    }, (error) => {
      console.error("Error fetching milestones:", error);
    });
    
    return () => unsubscribe();
  }, [user, selectedProjectId]);

  const handleAddProject = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    
    try {
      await addDoc(collection(db, 'projects'), {
        title: newProjectTitle,
        description: newProjectDesc,
        status: 'Active',
        category: 'Robotics',
        progress: 0,
        ownerId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setNewProjectTitle('');
      setNewProjectDesc('');
      setIsAddingProject(false);
    } catch (err) {
      console.error(err);
      alert('Error creating project');
    }
  };

  const handleAddMilestone = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !selectedProjectId) return;
    
    try {
      await addDoc(collection(db, `projects/${selectedProjectId}/milestones`), {
        projectId: selectedProjectId,
        title: newMilestoneTitle,
        description: newMilestoneDesc,
        completed: false,
        ownerId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      setNewMilestoneTitle('');
      setNewMilestoneDesc('');
      setIsAddingMilestone(false);
    } catch (err) {
      console.error(err);
      alert('Error creating milestone');
    }
  };

  const toggleMilestone = async (m: ProjectMilestone) => {
    if (!user || !selectedProjectId) return;
    try {
      await updateDoc(doc(db, `projects/${selectedProjectId}/milestones`, m.id), {
        completed: !m.completed,
        updatedAt: serverTimestamp()
      });
    } catch (err) {
      console.error(err);
    }
  };

  const deleteMilestone = async (mId: string) => {
    if (!user || !selectedProjectId) return;
    try {
      await deleteDoc(doc(db, `projects/${selectedProjectId}/milestones`, mId));
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <section id="progress" className="py-24 bg-base-dark border-t border-base-border">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <Milestone className="mx-auto text-gray-500 mb-4" size={48} />
          <h2 className="text-3xl font-bold font-display text-white mb-4">Progress Dashboard</h2>
          <p className="text-gray-400 mb-8">Please log in to track your project milestones.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="progress" className="py-24 bg-base-dark border-t border-base-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Milestone className="text-vidyut-pink" size={24} />
              <h2 className="text-vidyut-pink font-semibold uppercase tracking-wider text-sm">Dashboard</h2>
            </div>
            <h3 className="text-3xl md:text-5xl font-bold font-display text-white mb-4">Your Progress</h3>
            <p className="text-gray-400 max-w-2xl text-lg">
              Manage your projects and track milestones.
            </p>
          </div>
          {!isAddingProject && (
            <button 
              onClick={() => setIsAddingProject(true)}
              className="mt-6 md:mt-0 bg-transparent border border-base-border text-white px-6 py-3 rounded-sm font-semibold hover:bg-base-card transition-colors flex items-center justify-center space-x-2"
            >
              <Plus size={18} />
              <span>New Project</span>
            </button>
          )}
        </div>

        {isAddingProject && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#0a0a0a] border border-base-border p-6 rounded-sm mb-8"
          >
            <h4 className="text-xl font-bold text-white mb-4">Create New Project</h4>
            <form onSubmit={handleAddProject} className="space-y-4">
              <input 
                type="text" 
                value={newProjectTitle}
                onChange={e => setNewProjectTitle(e.target.value)}
                placeholder="Project Title" 
                required
                className="w-full p-3 bg-base-dark border border-base-border text-white focus:border-vidyut-pink focus:outline-none rounded-sm"
              />
              <textarea 
                value={newProjectDesc}
                onChange={e => setNewProjectDesc(e.target.value)}
                placeholder="Brief description" 
                required
                rows={3}
                className="w-full p-3 bg-base-dark border border-base-border text-white focus:border-vidyut-pink focus:outline-none rounded-sm resize-none"
              />
              <div className="flex justify-end space-x-4">
                <button 
                  type="button" 
                  onClick={() => setIsAddingProject(false)}
                  className="px-4 py-2 text-gray-400 hover:text-white"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-6 py-2 bg-vidyut-pink text-white font-semibold rounded-sm hover:bg-vidyut-pink/90 transition-colors"
                >
                  Create
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {loading ? (
          <div className="flex justify-center items-center h-48">
            <Loader2 className="animate-spin text-vidyut-pink" size={32} />
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-12 border border-dashed border-base-border rounded-sm">
            <p className="text-gray-400">You haven't created any projects yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Project List */}
            <div className="lg:col-span-1 space-y-2">
              {projects.map(proj => (
                <button
                  key={proj.id}
                  onClick={() => setSelectedProjectId(proj.id)}
                  className={`w-full text-left p-4 rounded-sm border transition-colors ${
                    selectedProjectId === proj.id 
                      ? 'border-vidyut-pink bg-vidyut-pink/5 text-white' 
                      : 'border-base-border bg-[#0a0a0a] text-gray-400 hover:border-gray-700 hover:text-gray-200'
                  }`}
                >
                  <div className="font-semibold truncate">{proj.title}</div>
                  <div className="text-xs mt-1 truncate">{proj.category} • {proj.status}</div>
                </button>
              ))}
            </div>

            {/* Milestones for Selected Project */}
            <div className="lg:col-span-3 bg-[#0a0a0a] border border-base-border rounded-sm p-6">
              <div className="flex justify-between items-center mb-6 border-b border-base-border pb-4">
                <h4 className="text-2xl font-bold text-white">Project Milestones</h4>
                {!isAddingMilestone && (
                  <button 
                    onClick={() => setIsAddingMilestone(true)}
                    className="text-vidyut-pink hover:text-white transition-colors flex items-center space-x-1 text-sm font-semibold"
                  >
                    <Plus size={16} />
                    <span>Add Milestone</span>
                  </button>
                )}
              </div>

              {isAddingMilestone && (
                <form onSubmit={handleAddMilestone} className="mb-6 p-4 bg-base-dark border border-base-border rounded-sm space-y-4">
                  <input 
                    type="text" 
                    value={newMilestoneTitle}
                    onChange={e => setNewMilestoneTitle(e.target.value)}
                    placeholder="Milestone Title" 
                    required
                    className="w-full p-2 bg-[#0a0a0a] border border-base-border text-white focus:border-vidyut-pink focus:outline-none rounded-sm text-sm"
                  />
                  <input 
                    type="text" 
                    value={newMilestoneDesc}
                    onChange={e => setNewMilestoneDesc(e.target.value)}
                    placeholder="Description (optional)" 
                    className="w-full p-2 bg-[#0a0a0a] border border-base-border text-white focus:border-vidyut-pink focus:outline-none rounded-sm text-sm"
                  />
                  <div className="flex justify-end space-x-3">
                    <button 
                      type="button" 
                      onClick={() => setIsAddingMilestone(false)}
                      className="text-xs text-gray-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="px-4 py-1.5 bg-vidyut-pink text-white text-xs font-semibold rounded-sm hover:bg-vidyut-pink/90"
                    >
                      Save
                    </button>
                  </div>
                </form>
              )}

              {milestones.length === 0 ? (
                <p className="text-gray-500 text-sm italic py-4">No milestones yet for this project.</p>
              ) : (
                <div className="space-y-3">
                  {milestones.map(m => (
                    <motion.div 
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-start justify-between p-4 border rounded-sm transition-colors ${
                        m.completed ? 'bg-base-dark border-green-500/20' : 'bg-base-dark border-base-border'
                      }`}
                    >
                      <div className="flex items-start space-x-4">
                        <button 
                          onClick={() => toggleMilestone(m)}
                          className="mt-1 focus:outline-none"
                        >
                          {m.completed ? (
                            <CheckCircle2 className="text-green-500" size={20} />
                          ) : (
                            <Circle className="text-gray-500 hover:text-vidyut-pink transition-colors" size={20} />
                          )}
                        </button>
                        <div>
                          <h5 className={`font-semibold ${m.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                            {m.title}
                          </h5>
                          {m.description && (
                            <p className="text-sm text-gray-500 mt-1">{m.description}</p>
                          )}
                        </div>
                      </div>
                      <button 
                        onClick={() => deleteMilestone(m.id)}
                        className="text-gray-600 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 size={16} />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
