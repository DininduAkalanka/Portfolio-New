import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, Zap, Briefcase, Calendar, MessageSquare, Settings as SettingsIcon, 
  Database, LogOut, Plus, Trash2, Edit, Save, X, ArrowLeft, Upload, Download, Check, Layers
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { storage } from '../utils/storage';
import './AdminDashboard.css';

function AdminDashboard() {
  const portfolio = usePortfolio();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [activeTab, setActiveTab] = useState('profile');
  const [successMsg, setSuccessMsg] = useState('');

  // Toast notifier helper
  const triggerToast = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  // ==========================================
  // PROFILE SUB-STATE & FORM
  // ==========================================
  const [profileForm, setProfileForm] = useState({ 
    ...portfolio.profile,
    rolesInput: portfolio.profile?.roles ? portfolio.profile.roles.join(', ') : ''
  });
  const [newStat, setNewStat] = useState({ label: '', value: '' });

  const handleProfileSave = (e) => {
    e.preventDefault();
    const rolesArray = profileForm.rolesInput.split(',').map(r => r.trim()).filter(Boolean);
    const { rolesInput, ...rest } = profileForm; // eslint-disable-line no-unused-vars
    portfolio.updateProfile({ ...rest, roles: rolesArray });
    triggerToast('Profile successfully updated!');
  };

  const handleSocialChange = (key, val) => {
    setProfileForm(prev => ({
      ...prev,
      social: { ...prev.social, [key]: val }
    }));
  };

  const handleAddStat = () => {
    if (!newStat.label || !newStat.value) return;
    const updatedStats = [...(profileForm.stats || []), newStat];
    setProfileForm(prev => ({ ...prev, stats: updatedStats }));
    portfolio.updateProfile({ stats: updatedStats });
    setNewStat({ label: '', value: '' });
    triggerToast('Statistic counter added!');
  };

  const handleRemoveStat = (idx) => {
    const updatedStats = profileForm.stats.filter((_, i) => i !== idx);
    setProfileForm(prev => ({ ...prev, stats: updatedStats }));
    portfolio.updateProfile({ stats: updatedStats });
    triggerToast('Statistic counter removed!');
  };

  // ==========================================
  // SKILLS SUB-STATE & FORM
  // ==========================================
  const [skillInput, setSkillInput] = useState({ name: '', level: 80, category: 'Frontend', icon: '⚡' });
  const [editingSkillId, setEditingSkillId] = useState(null);
  const [editingSkillData, setEditingSkillData] = useState({});

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (!skillInput.name) return;
    portfolio.addSkill(skillInput);
    setSkillInput({ name: '', level: 80, category: 'Frontend', icon: '⚡' });
    triggerToast('Skill successfully appended!');
  };

  const handleEditSkillStart = (skill) => {
    setEditingSkillId(skill.id);
    setEditingSkillData({ ...skill });
  };

  const handleEditSkillSave = () => {
    portfolio.updateSkill(editingSkillId, editingSkillData);
    setEditingSkillId(null);
    triggerToast('Skill level updated!');
  };

  const handleDeleteSkill = (id) => {
    if (window.confirm('Delete this skill?')) {
      portfolio.deleteSkill(id);
      triggerToast('Skill removed.');
    }
  };

  // ==========================================
  // PROJECTS SUB-STATE & FORM
  // ==========================================
  const [projectInput, setProjectInput] = useState({
    title: '', description: '', shortDescription: '', category: 'Web', 
    tags: '', liveUrl: '', githubUrl: '', featured: false
  });
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [editingProjectData, setEditingProjectData] = useState({});

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!projectInput.title) return;
    const tagsArray = projectInput.tags.split(',').map(t => t.trim()).filter(Boolean);
    portfolio.addProject({ ...projectInput, tags: tagsArray });
    setProjectInput({
      title: '', description: '', shortDescription: '', category: 'Web', 
      tags: '', liveUrl: '', githubUrl: '', featured: false
    });
    triggerToast('Project created successfully!');
  };

  const handleEditProjectStart = (proj) => {
    setEditingProjectId(proj.id);
    setEditingProjectData({ ...proj, tags: proj.tags.join(', ') });
  };

  const handleEditProjectSave = () => {
    const tagsArray = editingProjectData.tags.split(',').map(t => t.trim()).filter(Boolean);
    portfolio.updateProject(editingProjectId, { ...editingProjectData, tags: tagsArray });
    setEditingProjectId(null);
    triggerToast('Project details modified!');
  };

  const handleDeleteProject = (id) => {
    if (window.confirm('Delete this project?')) {
      portfolio.deleteProject(id);
      triggerToast('Project archived.');
    }
  };

  // ==========================================
  // EXPERIENCE SUB-STATE & FORM
  // ==========================================
  const [expInput, setExpInput] = useState({
    role: '', company: '', location: '', startDate: '', endDate: 'Present', 
    description: '', highlights: '', liveUrl: '', githubUrl: ''
  });
  const [editingExpId, setEditingExpId] = useState(null);
  const [editingExpData, setEditingExpData] = useState({});

  const handleAddExperience = (e) => {
    e.preventDefault();
    if (!expInput.role || !expInput.company) return;
    const highlightsArray = expInput.highlights.split('\n').map(h => h.trim()).filter(Boolean);
    portfolio.addExperience({ ...expInput, highlights: highlightsArray });
    setExpInput({
      role: '', company: '', location: '', startDate: '', endDate: 'Present', 
      description: '', highlights: '', liveUrl: '', githubUrl: ''
    });
    triggerToast('Employment term added!');
  };

  const handleEditExpStart = (exp) => {
    setEditingExpId(exp.id);
    setEditingExpData({ ...exp, highlights: exp.highlights ? exp.highlights.join('\n') : '' });
  };

  const handleEditExpSave = () => {
    const highlightsArray = editingExpData.highlights.split('\n').map(h => h.trim()).filter(Boolean);
    portfolio.updateExperience(editingExpId, { ...editingExpData, highlights: highlightsArray });
    setEditingExpId(null);
    triggerToast('Employment term updated!');
  };

  const handleDeleteExperience = (id) => {
    if (window.confirm('Delete this experience?')) {
      portfolio.deleteExperience(id);
      triggerToast('Experience role removed.');
    }
  };

  // ==========================================
  // SERVICES SUB-STATE & FORM
  // ==========================================
  const [serviceInput, setServiceInput] = useState({ icon: 'code', title: '', description: '', features: '' });
  const [editingServiceId, setEditingServiceId] = useState(null);
  const [editingServiceData, setEditingServiceData] = useState({});

  const handleAddService = (e) => {
    e.preventDefault();
    if (!serviceInput.title) return;
    const featuresArray = serviceInput.features.split(',').map(f => f.trim()).filter(Boolean);
    portfolio.addService({ ...serviceInput, features: featuresArray });
    setServiceInput({ icon: 'code', title: '', description: '', features: '' });
    triggerToast('Service created successfully!');
  };

  const handleEditServiceStart = (svc) => {
    setEditingServiceId(svc.id);
    setEditingServiceData({ ...svc, features: svc.features ? svc.features.join(', ') : '' });
  };

  const handleEditServiceSave = () => {
    const featuresArray = editingServiceData.features.split(',').map(f => f.trim()).filter(Boolean);
    portfolio.updateService(editingServiceId, { ...editingServiceData, features: featuresArray });
    setEditingServiceId(null);
    triggerToast('Service details updated!');
  };

  const handleDeleteService = (id) => {
    if (window.confirm('Delete this service?')) {
      portfolio.deleteService(id);
      triggerToast('Service removed.');
    }
  };

  // ==========================================
  // TESTIMONIALS SUB-STATE & FORM
  // ==========================================
  const [testInput, setTestInput] = useState({ name: '', role: '', content: '', avatar: '' });
  const [editingTestId, setEditingTestId] = useState(null);
  const [editingTestData, setEditingTestData] = useState({});

  const handleAddTestimonial = (e) => {
    e.preventDefault();
    if (!testInput.name || !testInput.content) return;
    portfolio.addTestimonial(testInput);
    setTestInput({ name: '', role: '', content: '', avatar: '' });
    triggerToast('Recommendation saved!');
  };

  const handleEditTestStart = (t) => {
    setEditingTestId(t.id);
    setEditingTestData({ ...t });
  };

  const handleEditTestSave = () => {
    portfolio.updateTestimonial(editingTestId, editingTestData);
    setEditingTestId(null);
    triggerToast('Recommendation modified!');
  };

  const handleDeleteTestimonial = (id) => {
    if (window.confirm('Delete this testimonial?')) {
      portfolio.deleteTestimonial(id);
      triggerToast('Testimonial removed.');
    }
  };

  // ==========================================
  // SETTINGS & BACKUP FORM
  // ==========================================
  const [settingsForm, setSettingsForm] = useState({ ...portfolio.settings });
  
  const handleSettingsSave = (e) => {
    e.preventDefault();
    portfolio.updateSettings(settingsForm);
    triggerToast('System credentials updated!');
  };

  const handleDataExport = () => {
    storage.exportData();
    triggerToast('JSON Backup downloaded!');
  };

  const handleDataImport = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      await storage.importData(file);
      triggerToast('State successfully restored!');
      // Reload page to reinitialize app with new storage data
      setTimeout(() => window.location.reload(), 1500);
    } catch (err) {
      alert('Failed to parse file: ' + err.message);
    }
  };

  if (!portfolio.isAdmin) return null;

  return (
    <div className="admin-dashboard">
      
      {/* Toast Notification */}
      {successMsg && (
        <div style={{ position: 'fixed', top: '24px', right: '24px', zIndex: 1000, background: 'var(--gradient-primary)', color: 'white', padding: '12px 24px', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: 'var(--shadow-lg)' }}>
          <Check size={18} />
          <span style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{successMsg}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="admin-header">
        <div className="admin-header-title">
          <button onClick={() => navigate('/')} className="btn btn-secondary btn-icon btn-sm" style={{ borderRadius: '50%' }} aria-label="Home">
            <ArrowLeft size={16} />
          </button>
          <h2>
            System <span className="gradient-text">Dashboard</span>
          </h2>
        </div>
        <button 
          onClick={() => { portfolio.logout(); navigate('/admin'); }} 
          className="btn btn-danger btn-sm"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
        >
          <LogOut size={14} /> Logout
        </button>
      </header>

      {/* Main Workspace */}
      <div className="admin-workspace">
        
        {/* Sidebar Navigation */}
        <aside className="admin-sidebar">
          {[
            { id: 'profile', label: 'Edit Profile', icon: <User size={16} /> },
            { id: 'skills', label: 'Skills & Tech', icon: <Zap size={16} /> },
            { id: 'projects', label: 'Projects Grid', icon: <Briefcase size={16} /> },
            { id: 'experience', label: 'Work History', icon: <Calendar size={16} /> },
            { id: 'services', label: 'Services Grid', icon: <Layers size={16} /> },
            { id: 'testimonials', label: 'Testimonials', icon: <MessageSquare size={16} /> },
            { id: 'settings', label: 'Settings', icon: <SettingsIcon size={16} /> },
            { id: 'backup', label: 'Backup & Restore', icon: <Database size={16} /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`admin-sidebar-tab ${activeTab === tab.id ? 'admin-sidebar-tab--active' : ''}`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </aside>

        {/* Tab Contents */}
        <main className="admin-main">
          <div className="admin-container">
            
            {/* TAB: PROFILE */}
            {activeTab === 'profile' && (
              <div>
                <h3 className="admin-tab-title">Personal Profile Settings</h3>
                <form onSubmit={handleProfileSave}>
                  <div className="admin-form-grid">
                    <div className="admin-form-group">
                      <label className="form-label">Full Name</label>
                      <input 
                        type="text" 
                        value={profileForm.name || ''} 
                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })} 
                        className="form-input" 
                        required 
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">Email Address</label>
                      <input 
                        type="email" 
                        value={profileForm.email || ''} 
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })} 
                        className="form-input" 
                        required 
                      />
                    </div>
                  </div>

                  <div className="admin-form-grid">
                    <div className="admin-form-group">
                      <label className="form-label">Location</label>
                      <input 
                        type="text" 
                        value={profileForm.location || ''} 
                        onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })} 
                        className="form-input" 
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">Resume URL</label>
                      <input 
                        type="text" 
                        value={profileForm.resumeUrl || ''} 
                        onChange={(e) => setProfileForm({ ...profileForm, resumeUrl: e.target.value })} 
                        className="form-input" 
                      />
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Avatar Image URL</label>
                    <input 
                      type="text" 
                      value={profileForm.avatar || ''} 
                      onChange={(e) => setProfileForm({ ...profileForm, avatar: e.target.value })} 
                      className="form-input" 
                      placeholder="https://example.com/your-photo.jpg"
                    />
                    {profileForm.avatar && (
                      <div style={{ marginTop: '8px' }}>
                        <img src={profileForm.avatar} alt="Preview" style={{ width: '60px', height: '60px', borderRadius: '50%', objectFit: 'cover', border: '1px solid var(--border-color)' }} />
                      </div>
                    )}
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Roles Carousel (Comma-separated)</label>
                    <input 
                      type="text" 
                      value={profileForm.rolesInput || ''} 
                      onChange={(e) => setProfileForm({ ...profileForm, rolesInput: e.target.value })} 
                      className="form-input" 
                      placeholder="Full Stack Developer, AI Engineer, UI/UX Designer"
                      required
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Brief Hook (shortBio)</label>
                    <input 
                      type="text" 
                      value={profileForm.shortBio || ''} 
                      onChange={(e) => setProfileForm({ ...profileForm, shortBio: e.target.value })} 
                      className="form-input" 
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Long Biography (bio)</label>
                    <textarea 
                      value={profileForm.bio || ''} 
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })} 
                      className="form-textarea" 
                      rows={4} 
                    />
                  </div>

                  <h4 style={{ fontSize: 'var(--text-base)', margin: 'var(--space-lg) 0 var(--space-sm) 0' }}>Social Handles</h4>
                  <div className="admin-form-grid" style={{ marginBottom: 'var(--space-sm)' }}>
                    <div className="admin-form-group">
                      <label className="form-label">GitHub</label>
                      <input 
                        type="text" 
                        value={profileForm.social?.github || ''} 
                        onChange={(e) => handleSocialChange('github', e.target.value)} 
                        className="form-input" 
                        placeholder="https://github.com/yourusername"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">LinkedIn</label>
                      <input 
                        type="text" 
                        value={profileForm.social?.linkedin || ''} 
                        onChange={(e) => handleSocialChange('linkedin', e.target.value)} 
                        className="form-input" 
                        placeholder="https://linkedin.com/in/yourusername"
                      />
                    </div>
                  </div>
                  <div className="admin-form-grid" style={{ marginBottom: 'var(--space-xl)' }}>
                    <div className="admin-form-group">
                      <label className="form-label">Twitter / X</label>
                      <input 
                        type="text" 
                        value={profileForm.social?.twitter || ''} 
                        onChange={(e) => handleSocialChange('twitter', e.target.value)} 
                        className="form-input" 
                        placeholder="https://x.com/yourusername"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">Dribbble</label>
                      <input 
                        type="text" 
                        value={profileForm.social?.dribbble || ''} 
                        onChange={(e) => handleSocialChange('dribbble', e.target.value)} 
                        className="form-input" 
                        placeholder="https://dribbble.com/yourusername"
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    <Save size={16} /> Save Profile Settings
                  </button>
                </form>

                {/* Substats */}
                <h4 style={{ fontSize: 'var(--text-base)', margin: 'var(--space-2xl) 0 var(--space-md) 0', borderTop: '1px solid var(--border-color)', paddingTop: 'var(--space-lg)' }}>
                  Stat Chips Counters
                </h4>
                <div className="admin-chip-grid">
                  {profileForm.stats && profileForm.stats.map((stat, i) => (
                    <div key={i} className="admin-stat-chip">
                      <div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>{stat.label}</div>
                        <div style={{ fontSize: 'var(--text-lg)', fontWeight: 'bold' }}>{stat.value}</div>
                      </div>
                      <button onClick={() => handleRemoveStat(i)} className="btn btn-danger btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginTop: 'var(--space-md)' }}>
                  <input 
                    type="text" 
                    placeholder="Stat Label (e.g., Happy Clients)" 
                    value={newStat.label} 
                    onChange={(e) => setNewStat({ ...newStat, label: e.target.value })} 
                    className="form-input" 
                    style={{ flex: 1 }} 
                  />
                  <input 
                    type="text" 
                    placeholder="Stat Value (e.g., 20+)" 
                    value={newStat.value} 
                    onChange={(e) => setNewStat({ ...newStat, value: e.target.value })} 
                    className="form-input" 
                    style={{ flex: 1 }} 
                  />
                  <button onClick={handleAddStat} className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Plus size={16} /> Append
                  </button>
                </div>
              </div>
            )}

            {/* TAB: SKILLS */}
            {activeTab === 'skills' && (
              <div>
                <h3 className="admin-tab-title">Skills Management</h3>
                
                {/* Add new Skill Form */}
                <form onSubmit={handleAddSkill} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end', background: 'var(--bg-tertiary)', padding: 'var(--space-md)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: 'var(--space-2xl)' }}>
                  <div style={{ flex: 2, minWidth: '150px' }}>
                    <label className="form-label" style={{ fontSize: 'var(--text-xs)' }}>Skill Name</label>
                    <input 
                      type="text" 
                      placeholder="React" 
                      value={skillInput.name} 
                      onChange={(e) => setSkillInput({ ...skillInput, name: e.target.value })} 
                      className="form-input" 
                      required 
                    />
                  </div>
                  <div style={{ flex: 1, minWidth: '80px' }}>
                    <label className="form-label" style={{ fontSize: 'var(--text-xs)' }}>Icon (Emoji)</label>
                    <input 
                      type="text" 
                      placeholder="⚛️" 
                      value={skillInput.icon} 
                      onChange={(e) => setSkillInput({ ...skillInput, icon: e.target.value })} 
                      className="form-input" 
                    />
                  </div>
                  <div style={{ flex: 1.5, minWidth: '130px' }}>
                    <label className="form-label" style={{ fontSize: 'var(--text-xs)' }}>Category</label>
                    <select 
                      value={skillInput.category} 
                      onChange={(e) => setSkillInput({ ...skillInput, category: e.target.value })} 
                      className="form-select"
                    >
                      <option>Frontend</option>
                      <option>Backend</option>
                      <option>AI/ML</option>
                      <option>Tools</option>
                    </select>
                  </div>
                  <div style={{ flex: 1, minWidth: '100px' }}>
                    <label className="form-label" style={{ fontSize: 'var(--text-xs)' }}>Proficiency ({skillInput.level}%)</label>
                    <input 
                      type="range" 
                      min="1" 
                      max="100" 
                      value={skillInput.level} 
                      onChange={(e) => setSkillInput({ ...skillInput, level: parseInt(e.target.value) })} 
                      style={{ width: '100%', accentColor: 'var(--accent-purple)' }} 
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ height: '42px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Plus size={16} /> Append
                  </button>
                </form>

                {/* Skills Interactive List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                  {portfolio.skills.map((skill) => (
                    <div key={skill.id} className="admin-card-row">
                      
                      {editingSkillId === skill.id ? (
                        /* Editing Skill Mode */
                        <div className="admin-inline-edit">
                          <input 
                            type="text" 
                            value={editingSkillData.name || ''} 
                            onChange={(e) => setEditingSkillData({ ...editingSkillData, name: e.target.value })} 
                            className="form-input" 
                            style={{ width: '150px' }} 
                          />
                          <input 
                            type="text" 
                            value={editingSkillData.icon || ''} 
                            onChange={(e) => setEditingSkillData({ ...editingSkillData, icon: e.target.value })} 
                            className="form-input" 
                            style={{ width: '60px' }} 
                          />
                          <select 
                            value={editingSkillData.category || 'Frontend'} 
                            onChange={(e) => setEditingSkillData({ ...editingSkillData, category: e.target.value })} 
                            className="form-select"
                            style={{ width: '130px' }}
                          >
                            <option>Frontend</option>
                            <option>Backend</option>
                            <option>AI/ML</option>
                            <option>Tools</option>
                          </select>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1 }}>
                            <input 
                              type="range" 
                              min="1" 
                              max="100" 
                              value={editingSkillData.level || 80} 
                              onChange={(e) => setEditingSkillData({ ...editingSkillData, level: parseInt(e.target.value) })} 
                              style={{ width: '100%', accentColor: 'var(--accent-purple)' }} 
                            />
                            <span style={{ fontSize: 'var(--text-xs)', width: '35px', textAlign: 'right' }}>{editingSkillData.level}%</span>
                          </div>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button onClick={handleEditSkillSave} className="btn btn-primary btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Save size={12} />
                            </button>
                            <button onClick={() => setEditingSkillId(null)} className="btn btn-secondary btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <X size={12} />
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Normal Skill Display Mode */
                        <>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: 'var(--text-lg)' }}>{skill.icon || '⚡'}</span>
                            <div>
                              <h4 style={{ margin: 0, fontSize: 'var(--text-base)' }}>{skill.name}</h4>
                              <span style={{ fontSize: '10px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                                {skill.category.toUpperCase()} &bull; {skill.level}%
                              </span>
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => handleEditSkillStart(skill)} className="btn btn-secondary btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Edit size={12} />
                            </button>
                            <button onClick={() => handleDeleteSkill(skill.id)} className="btn btn-danger btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </>
                      )}

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: PROJECTS */}
            {activeTab === 'projects' && (
              <div>
                <h3 className="admin-tab-title">Projects Grid Showcase</h3>

                {/* Add new Project Form */}
                <form onSubmit={handleAddProject} style={{ background: 'var(--bg-tertiary)', padding: 'var(--space-lg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: 'var(--space-2xl)' }}>
                  <h4 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-md)', color: 'var(--text-accent)' }}>Add New Project</h4>
                  
                  <div className="admin-form-grid">
                    <div className="admin-form-group">
                      <label className="form-label">Project Title</label>
                      <input 
                        type="text" 
                        value={projectInput.title} 
                        onChange={(e) => setProjectInput({ ...projectInput, title: e.target.value })} 
                        className="form-input" 
                        placeholder="AI Content Studio"
                        required 
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">Category</label>
                      <select 
                        value={projectInput.category} 
                        onChange={(e) => setProjectInput({ ...projectInput, category: e.target.value })} 
                        className="form-select"
                      >
                        <option>AI/ML</option>
                        <option>Web</option>
                        <option>Mobile</option>
                      </select>
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Short Tagline Description</label>
                    <input 
                      type="text" 
                      value={projectInput.shortDescription} 
                      onChange={(e) => setProjectInput({ ...projectInput, shortDescription: e.target.value })} 
                      className="form-input" 
                      placeholder="AI content generator platform using GPT-4"
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Long Detailed Description</label>
                    <textarea 
                      value={projectInput.description} 
                      onChange={(e) => setProjectInput({ ...projectInput, description: e.target.value })} 
                      className="form-textarea" 
                      rows={3} 
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Tags (separated by comma)</label>
                    <input 
                      type="text" 
                      value={projectInput.tags} 
                      onChange={(e) => setProjectInput({ ...projectInput, tags: e.target.value })} 
                      className="form-input" 
                      placeholder="React, Python, OpenAI, TensorFlow" 
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Project Cover Image URL</label>
                    <input 
                      type="text" 
                      value={projectInput.image || ''} 
                      onChange={(e) => setProjectInput({ ...projectInput, image: e.target.value })} 
                      className="form-input" 
                      placeholder="https://example.com/project-screenshot.png" 
                    />
                    {projectInput.image && (
                      <div style={{ marginTop: '8px' }}>
                        <img src={projectInput.image} alt="Preview" style={{ width: '120px', height: '80px', borderRadius: 'var(--radius-md)', objectFit: 'cover', border: '1px solid var(--border-color)' }} />
                      </div>
                    )}
                  </div>

                  <div className="admin-form-grid">
                    <div className="admin-form-group">
                      <label className="form-label">Live Site URL</label>
                      <input 
                        type="text" 
                        value={projectInput.liveUrl} 
                        onChange={(e) => setProjectInput({ ...projectInput, liveUrl: e.target.value })} 
                        className="form-input" 
                        placeholder="#"
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">GitHub URL</label>
                      <input 
                        type="text" 
                        value={projectInput.githubUrl} 
                        onChange={(e) => setProjectInput({ ...projectInput, githubUrl: e.target.value })} 
                        className="form-input" 
                        placeholder="#"
                      />
                    </div>
                  </div>

                  <div className="admin-form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: 'var(--space-md) 0' }}>
                    <input 
                      id="proj-featured"
                      type="checkbox" 
                      checked={projectInput.featured} 
                      onChange={(e) => setProjectInput({ ...projectInput, featured: e.target.checked })} 
                      style={{ width: '16px', height: '16px', accentColor: 'var(--accent-purple)' }}
                    />
                    <label htmlFor="proj-featured" className="form-label" style={{ margin: 0, cursor: 'pointer' }}>Pin project to featured grids</label>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Plus size={16} /> Save Project
                  </button>
                </form>

                {/* Projects Grid List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                  {portfolio.projects.map((proj) => (
                    <div key={proj.id} className="admin-card-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                      
                      {editingProjectId === proj.id ? (
                        /* Editing Project Form Mode */
                        <div>
                          <div className="admin-form-grid">
                            <input 
                              type="text" 
                              value={editingProjectData.title || ''} 
                              onChange={(e) => setEditingProjectData({ ...editingProjectData, title: e.target.value })} 
                              className="form-input" 
                            />
                            <select 
                              value={editingProjectData.category || 'Web'} 
                              onChange={(e) => setEditingProjectData({ ...editingProjectData, category: e.target.value })} 
                              className="form-select"
                            >
                              <option>AI/ML</option>
                              <option>Web</option>
                              <option>Mobile</option>
                            </select>
                          </div>
                          
                          <input 
                            type="text" 
                            value={editingProjectData.shortDescription || ''} 
                            onChange={(e) => setEditingProjectData({ ...editingProjectData, shortDescription: e.target.value })} 
                            className="form-input" 
                            style={{ margin: '8px 0' }}
                          />

                          <textarea 
                            value={editingProjectData.description || ''} 
                            onChange={(e) => setEditingProjectData({ ...editingProjectData, description: e.target.value })} 
                            className="form-textarea" 
                            rows={3} 
                          />

                          <input 
                            type="text" 
                            value={editingProjectData.tags || ''} 
                            onChange={(e) => setEditingProjectData({ ...editingProjectData, tags: e.target.value })} 
                            className="form-input" 
                            placeholder="Tags..." 
                            style={{ margin: '8px 0' }}
                          />

                          <div className="admin-form-grid" style={{ margin: '8px 0' }}>
                            <input 
                              type="text" 
                              value={editingProjectData.liveUrl || ''} 
                              onChange={(e) => setEditingProjectData({ ...editingProjectData, liveUrl: e.target.value })} 
                              className="form-input" 
                              placeholder="Live URL"
                            />
                            <input 
                              type="text" 
                              value={editingProjectData.githubUrl || ''} 
                              onChange={(e) => setEditingProjectData({ ...editingProjectData, githubUrl: e.target.value })} 
                              className="form-input" 
                              placeholder="GitHub URL"
                            />
                          </div>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '8px 0' }}>
                            <input 
                              id={`edit-featured-${proj.id}`}
                              type="checkbox" 
                              checked={editingProjectData.featured || false} 
                              onChange={(e) => setEditingProjectData({ ...editingProjectData, featured: e.target.checked })} 
                            />
                            <label htmlFor={`edit-featured-${proj.id}`}>Featured project Pin</label>
                          </div>

                          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                            <button onClick={handleEditProjectSave} className="btn btn-primary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <Save size={12} /> Save
                            </button>
                            <button onClick={() => setEditingProjectId(null)} className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <X size={12} /> Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Normal Project Row Mode */
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '14px' }}>
                          <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <h4 style={{ margin: 0, fontSize: 'var(--text-lg)' }}>{proj.title}</h4>
                              <span style={{ fontSize: '9px', background: 'var(--border-color)', padding: '2px 8px', borderRadius: 'var(--radius-full)', color: 'var(--accent-purple-light)', border: '1px solid var(--border-color)' }}>
                                {proj.category}
                              </span>
                              {proj.featured && (
                                <span style={{ fontSize: '9px', background: 'rgba(236,72,153,0.1)', color: 'var(--accent-pink-light)', padding: '2px 8px', borderRadius: 'var(--radius-full)' }}>
                                  Featured
                                </span>
                              )}
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', margin: '8px 0' }}>{proj.shortDescription || proj.description}</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                              {proj.tags.map((t, idx) => (
                                <span key={idx} className="tag" style={{ fontSize: '9px' }}>{t}</span>
                              ))}
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => handleEditProjectStart(proj)} className="btn btn-secondary btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Edit size={12} />
                            </button>
                            <button onClick={() => handleDeleteProject(proj.id)} className="btn btn-danger btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: EXPERIENCE */}
            {activeTab === 'experience' && (
              <div>
                <h3 className="admin-tab-title">Work & Experience History</h3>

                {/* Add new Experience Form */}
                <form onSubmit={handleAddExperience} style={{ background: 'var(--bg-tertiary)', padding: 'var(--space-lg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: 'var(--space-2xl)' }}>
                  <h4 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-md)', color: 'var(--text-accent)' }}>Add Employment History</h4>
                  
                  <div className="admin-form-grid">
                    <div className="admin-form-group">
                      <label className="form-label">Role / Job Title</label>
                      <input 
                        type="text" 
                        value={expInput.role} 
                        onChange={(e) => setExpInput({ ...expInput, role: e.target.value })} 
                        className="form-input" 
                        placeholder="Senior Developer"
                        required 
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">Company Name</label>
                      <input 
                        type="text" 
                        value={expInput.company} 
                        onChange={(e) => setExpInput({ ...expInput, company: e.target.value })} 
                        className="form-input" 
                        placeholder="TechVision Labs"
                        required 
                      />
                    </div>
                  </div>

                  <div className="admin-form-grid">
                    <div className="admin-form-group">
                      <label className="form-label">Location</label>
                      <input 
                        type="text" 
                        value={expInput.location} 
                        onChange={(e) => setExpInput({ ...expInput, location: e.target.value })} 
                        className="form-input" 
                        placeholder="Remote / Bangalore" 
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-sm)' }}>
                      <div className="admin-form-group">
                        <label className="form-label">Start Date</label>
                        <input 
                          type="text" 
                          value={expInput.startDate} 
                          onChange={(e) => setExpInput({ ...expInput, startDate: e.target.value })} 
                          className="form-input" 
                          placeholder="2024-01" 
                        />
                      </div>
                      <div className="admin-form-group">
                        <label className="form-label">End Date</label>
                        <input 
                          type="text" 
                          value={expInput.endDate} 
                          onChange={(e) => setExpInput({ ...expInput, endDate: e.target.value })} 
                          className="form-input" 
                          placeholder="Present" 
                        />
                      </div>
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Role summary / Description</label>
                    <textarea 
                      value={expInput.description} 
                      onChange={(e) => setExpInput({ ...expInput, description: e.target.value })} 
                      className="form-textarea" 
                      rows={2} 
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Key Accomplishments (One per line)</label>
                    <textarea 
                      value={expInput.highlights} 
                      onChange={(e) => setExpInput({ ...expInput, highlights: e.target.value })} 
                      className="form-textarea" 
                      rows={3} 
                      placeholder="Led a team of 5 developers on product launch&#10;Reduced load time by 40%"
                    />
                  </div>

                  <div className="admin-form-grid">
                    <div className="admin-form-group">
                      <label className="form-label">Demo Link (URL)</label>
                      <input 
                        type="url" 
                        value={expInput.liveUrl || ''} 
                        onChange={(e) => setExpInput({ ...expInput, liveUrl: e.target.value })} 
                        className="form-input" 
                        placeholder="https://example.com/demo" 
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">GitHub Link (URL)</label>
                      <input 
                        type="url" 
                        value={expInput.githubUrl || ''} 
                        onChange={(e) => setExpInput({ ...expInput, githubUrl: e.target.value })} 
                        className="form-input" 
                        placeholder="https://github.com/username/project" 
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Plus size={16} /> Save Record
                  </button>
                </form>

                {/* Experience List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                  {portfolio.experience.map((exp) => (
                    <div key={exp.id} className="admin-card-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                      
                      {editingExpId === exp.id ? (
                        /* Editing Experience Form Mode */
                        <div>
                          <div className="admin-form-grid">
                            <input 
                              type="text" 
                              value={editingExpData.role || ''} 
                              onChange={(e) => setEditingExpData({ ...editingExpData, role: e.target.value })} 
                              className="form-input" 
                            />
                            <input 
                              type="text" 
                              value={editingExpData.company || ''} 
                              onChange={(e) => setEditingExpData({ ...editingExpData, company: e.target.value })} 
                              className="form-input" 
                            />
                          </div>

                          <div className="admin-form-grid" style={{ margin: '8px 0' }}>
                            <input 
                              type="text" 
                              value={editingExpData.location || ''} 
                              onChange={(e) => setEditingExpData({ ...editingExpData, location: e.target.value })} 
                              className="form-input" 
                            />
                            <div style={{ display: 'flex', gap: '4px' }}>
                              <input 
                                type="text" 
                                value={editingExpData.startDate || ''} 
                                onChange={(e) => setEditingExpData({ ...editingExpData, startDate: e.target.value })} 
                                className="form-input" 
                              />
                              <input 
                                type="text" 
                                value={editingExpData.endDate || ''} 
                                onChange={(e) => setEditingExpData({ ...editingExpData, endDate: e.target.value })} 
                                className="form-input" 
                              />
                            </div>
                          </div>

                          <textarea 
                            value={editingExpData.description || ''} 
                            onChange={(e) => setEditingExpData({ ...editingExpData, description: e.target.value })} 
                            className="form-textarea" 
                            rows={3} 
                          />

                          <textarea 
                            value={editingExpData.highlights || ''} 
                            onChange={(e) => setEditingExpData({ ...editingExpData, highlights: e.target.value })} 
                            className="form-textarea" 
                            rows={3} 
                            style={{ marginTop: '8px' }}
                          />

                          <div className="admin-form-grid" style={{ marginTop: '8px' }}>
                            <input 
                              type="url" 
                              value={editingExpData.liveUrl || ''} 
                              onChange={(e) => setEditingExpData({ ...editingExpData, liveUrl: e.target.value })} 
                              className="form-input" 
                              placeholder="Demo URL"
                            />
                            <input 
                              type="url" 
                              value={editingExpData.githubUrl || ''} 
                              onChange={(e) => setEditingExpData({ ...editingExpData, githubUrl: e.target.value })} 
                              className="form-input" 
                              placeholder="GitHub URL"
                            />
                          </div>

                          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                            <button onClick={handleEditExpSave} className="btn btn-primary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <Save size={12} /> Save
                            </button>
                            <button onClick={() => setEditingExpId(null)} className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <X size={12} /> Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Normal Experience Display Row Mode */
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '14px' }}>
                          <div>
                            <h4 style={{ margin: 0, fontSize: 'var(--text-lg)' }}>{exp.role}</h4>
                            <div style={{ color: 'var(--text-accent)', fontSize: 'var(--text-sm)' }}>
                              {exp.company} &bull; {exp.location}
                            </div>
                            <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', margin: '4px 0', fontFamily: 'var(--font-mono)' }}>
                              {exp.startDate} to {exp.endDate}
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', margin: '8px 0' }}>{exp.description}</p>
                            {exp.highlights && exp.highlights.length > 0 && (
                              <ul style={{ paddingLeft: '16px', margin: 0, fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)' }}>
                                {exp.highlights.map((h, i) => <li key={i}>{h}</li>)}
                              </ul>
                            )}
                            {(exp.liveUrl || exp.githubUrl) && (
                              <div style={{ display: 'flex', gap: '8px', marginTop: '8px', fontSize: 'var(--text-xs)' }}>
                                {exp.liveUrl && <span style={{ color: 'var(--text-accent)' }}>Live: {exp.liveUrl}</span>}
                                {exp.githubUrl && <span style={{ color: 'var(--text-accent)' }}>GitHub: {exp.githubUrl}</span>}
                              </div>
                            )}
                          </div>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => handleEditExpStart(exp)} className="btn btn-secondary btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Edit size={12} />
                            </button>
                            <button onClick={() => handleDeleteExperience(exp.id)} className="btn btn-danger btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: SERVICES */}
            {activeTab === 'services' && (
              <div>
                <h3 className="admin-tab-title">Services Offered</h3>

                {/* Add new Service Form */}
                <form onSubmit={handleAddService} style={{ background: 'var(--bg-tertiary)', padding: 'var(--space-lg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: 'var(--space-2xl)' }}>
                  <h4 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-md)', color: 'var(--text-accent)' }}>Add New Service</h4>
                  
                  <div className="admin-form-grid">
                    <div className="admin-form-group">
                      <label className="form-label">Service Title</label>
                      <input 
                        type="text" 
                        value={serviceInput.title} 
                        onChange={(e) => setServiceInput({ ...serviceInput, title: e.target.value })} 
                        className="form-input" 
                        placeholder="Cloud Architecture Design"
                        required 
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">Icon Identifier (code | brain | palette | lightbulb)</label>
                      <select 
                        value={serviceInput.icon} 
                        onChange={(e) => setServiceInput({ ...serviceInput, icon: e.target.value })} 
                        className="form-select"
                      >
                        <option value="code">code (Development)</option>
                        <option value="brain">brain (AI & Machine Learning)</option>
                        <option value="palette">palette (UX/UI Design)</option>
                        <option value="lightbulb">lightbulb (Consulting)</option>
                      </select>
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Brief Description</label>
                    <textarea 
                      value={serviceInput.description} 
                      onChange={(e) => setServiceInput({ ...serviceInput, description: e.target.value })} 
                      className="form-textarea" 
                      rows={2} 
                      placeholder="Explain what value you deliver with this service..."
                      required
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Feature Bullets (comma separated list)</label>
                    <input 
                      type="text" 
                      value={serviceInput.features} 
                      onChange={(e) => setServiceInput({ ...serviceInput, features: e.target.value })} 
                      className="form-input" 
                      placeholder="Kubernetes setup, AWS deploy, Performance optimization"
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Plus size={16} /> Save Service
                  </button>
                </form>

                {/* Services List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                  {(portfolio.services || []).map((svc) => (
                    <div key={svc.id} className="admin-card-row" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                      
                      {editingServiceId === svc.id ? (
                        /* Editing Service Form Mode */
                        <div>
                          <div className="admin-form-grid">
                            <input 
                              type="text" 
                              value={editingServiceData.title || ''} 
                              onChange={(e) => setEditingServiceData({ ...editingServiceData, title: e.target.value })} 
                              className="form-input" 
                            />
                            <select 
                              value={editingServiceData.icon || 'code'} 
                              onChange={(e) => setEditingServiceData({ ...editingServiceData, icon: e.target.value })} 
                              className="form-select"
                            >
                              <option value="code">code (Development)</option>
                              <option value="brain">brain (AI/ML)</option>
                              <option value="palette">palette (Design)</option>
                              <option value="lightbulb">lightbulb (Consulting)</option>
                            </select>
                          </div>
                          
                          <textarea 
                            value={editingServiceData.description || ''} 
                            onChange={(e) => setEditingServiceData({ ...editingServiceData, description: e.target.value })} 
                            className="form-textarea" 
                            rows={2} 
                            style={{ margin: '8px 0' }}
                          />

                          <input 
                            type="text" 
                            value={editingServiceData.features || ''} 
                            onChange={(e) => setEditingServiceData({ ...editingServiceData, features: e.target.value })} 
                            className="form-input" 
                            placeholder="Features (comma separated)..." 
                            style={{ margin: '8px 0' }}
                          />

                          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                            <button onClick={handleEditServiceSave} className="btn btn-primary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <Save size={12} /> Save
                            </button>
                            <button onClick={() => setEditingServiceId(null)} className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <X size={12} /> Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Normal Service Display Row Mode */
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '14px' }}>
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <h4 style={{ margin: 0, fontSize: 'var(--text-lg)' }}>{svc.title}</h4>
                              <span style={{ fontSize: '9px', background: 'var(--border-color)', padding: '2px 8px', borderRadius: 'var(--radius-full)', color: 'var(--accent-purple-light)', border: '1px solid var(--border-color)' }}>
                                icon: {svc.icon}
                              </span>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', margin: '8px 0' }}>{svc.description}</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                              {svc.features?.map((f, idx) => (
                                <span key={idx} className="tag" style={{ fontSize: '9px' }}>{f}</span>
                              ))}
                            </div>
                          </div>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => handleEditServiceStart(svc)} className="btn btn-secondary btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Edit size={12} />
                            </button>
                            <button onClick={() => handleDeleteService(svc.id)} className="btn btn-danger btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: TESTIMONIALS */}
            {activeTab === 'testimonials' && (
              <div>
                <h3 className="admin-tab-title">Testimonials Recommendations</h3>

                {/* Add Testimonial Form */}
                <form onSubmit={handleAddTestimonial} style={{ background: 'var(--bg-tertiary)', padding: 'var(--space-lg)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: 'var(--space-2xl)' }}>
                  <h4 style={{ fontSize: 'var(--text-base)', marginBottom: 'var(--space-md)', color: 'var(--text-accent)' }}>Add New Client Praise</h4>
                  
                  <div className="admin-form-grid">
                    <div className="admin-form-group">
                      <label className="form-label">Client Name</label>
                      <input 
                        type="text" 
                        value={testInput.name} 
                        onChange={(e) => setTestInput({ ...testInput, name: e.target.value })} 
                        className="form-input" 
                        placeholder="Sarah Chen"
                        required 
                      />
                    </div>
                    <div className="admin-form-group">
                      <label className="form-label">Client Role & Company</label>
                      <input 
                        type="text" 
                        value={testInput.role} 
                        onChange={(e) => setTestInput({ ...testInput, role: e.target.value })} 
                        className="form-input" 
                        placeholder="CTO, TechVision Labs"
                        required 
                      />
                    </div>
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Recommendation Content</label>
                    <textarea 
                      value={testInput.content} 
                      onChange={(e) => setTestInput({ ...testInput, content: e.target.value })} 
                      className="form-textarea" 
                      rows={3} 
                      required
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Avatar URL (optional)</label>
                    <input 
                      type="text" 
                      value={testInput.avatar || ''} 
                      onChange={(e) => setTestInput({ ...testInput, avatar: e.target.value })} 
                      className="form-input" 
                      placeholder="https://example.com/client-photo.jpg"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Plus size={16} /> Add Testimonial
                  </button>
                </form>

                {/* Testimonials List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                  {portfolio.testimonials.map((t) => (
                    <div key={t.id} className="admin-card-row">
                      
                      {editingTestId === t.id ? (
                        /* Editing Testimonial Form Mode */
                        <div style={{ width: '100%' }}>
                          <div className="admin-form-grid">
                            <input 
                              type="text" 
                              value={editingTestData.name || ''} 
                              onChange={(e) => setEditingTestData({ ...editingTestData, name: e.target.value })} 
                              className="form-input" 
                            />
                            <input 
                              type="text" 
                              value={editingTestData.role || ''} 
                              onChange={(e) => setEditingTestData({ ...editingTestData, role: e.target.value })} 
                              className="form-input" 
                            />
                          </div>

                          <input 
                            type="text" 
                            value={editingTestData.avatar || ''} 
                            onChange={(e) => setEditingTestData({ ...editingTestData, avatar: e.target.value })} 
                            className="form-input" 
                            placeholder="Avatar URL (optional)" 
                            style={{ marginTop: '8px' }}
                          />
                          
                          <textarea 
                            value={editingTestData.content || ''} 
                            onChange={(e) => setEditingTestData({ ...editingTestData, content: e.target.value })} 
                            className="form-textarea" 
                            rows={3} 
                            style={{ marginTop: '8px' }}
                          />

                          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
                            <button onClick={handleEditTestSave} className="btn btn-primary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <Save size={12} /> Save
                            </button>
                            <button onClick={() => setEditingTestId(null)} className="btn btn-secondary btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                              <X size={12} /> Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Normal Testimonial Display Row Mode */
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '14px', width: '100%' }}>
                          <div>
                            <h4 style={{ margin: 0, fontSize: 'var(--text-base)' }}>{t.name}</h4>
                            <div style={{ color: 'var(--text-accent)', fontSize: 'var(--text-xs)' }}>{t.role}</div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)', marginTop: '8px', fontStyle: 'italic' }}>
                              "{t.content}"
                            </p>
                          </div>
                          <div style={{ display: 'flex', gap: '8px' }}>
                            <button onClick={() => handleEditTestStart(t)} className="btn btn-secondary btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Edit size={12} />
                            </button>
                            <button onClick={() => handleDeleteTestimonial(t.id)} className="btn btn-danger btn-icon btn-sm" style={{ width: '32px', height: '32px' }}>
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      )}

                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: SYSTEM SETTINGS */}
            {activeTab === 'settings' && (
              <div>
                <h3 className="admin-tab-title">System Settings</h3>
                <form onSubmit={handleSettingsSave}>
                  <div className="admin-form-group">
                    <label className="form-label">Dashboard Access Password</label>
                    <input 
                      type="password" 
                      value={settingsForm.adminPassword || ''} 
                      onChange={(e) => setSettingsForm({ ...settingsForm, adminPassword: e.target.value })} 
                      className="form-input" 
                      required 
                    />
                  </div>

                  <div className="admin-form-group">
                    <label className="form-label">Site SEO Title Name</label>
                    <input 
                      type="text" 
                      value={settingsForm.siteName || ''} 
                      onChange={(e) => setSettingsForm({ ...settingsForm, siteName: e.target.value })} 
                      className="form-input" 
                    />
                  </div>

                  <div className="admin-form-group" style={{ marginBottom: 'var(--space-2xl)' }}>
                    <label className="form-label">Site Meta Description</label>
                    <textarea 
                      value={settingsForm.siteDescription || ''} 
                      onChange={(e) => setSettingsForm({ ...settingsForm, siteDescription: e.target.value })} 
                      className="form-textarea" 
                      rows={3} 
                    />
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="submit" className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Save size={16} /> Save Settings
                    </button>
                    <button 
                      type="button" 
                      onClick={() => {
                        if (window.confirm('Reset all portfolio entries to default template data? All your local customizations will be overwritten.')) {
                          portfolio.resetData();
                          triggerToast('Reset to default values.');
                          setTimeout(() => window.location.reload(), 1000);
                        }
                      }}
                      className="btn btn-danger"
                    >
                      Reset App Template
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* TAB: BACKUP & RESTORE */}
            {activeTab === 'backup' && (
              <div>
                <h3 className="admin-tab-title">State Backup & Restoration</h3>
                
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-2xl)', fontSize: 'var(--text-sm)' }}>
                  Since the entire state of this portfolio is maintained locally within the browser, we highly recommend downloading a JSON backup file after making major updates. You can restore your data on any device or browser by uploading the backup file.
                </p>

                <div className="admin-backup-grid">
                  
                  {/* Export */}
                  <div className="admin-backup-card">
                    <div style={{ color: 'var(--accent-cyan)', marginBottom: 'var(--space-md)' }}>
                      <Download size={40} style={{ margin: '0 auto' }} />
                    </div>
                    <h4>Export Backup</h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', margin: 'var(--space-sm) 0 var(--space-lg) 0' }}>
                      Package all your customized profile data, skills, projects, and work history into a clean JSON text document.
                    </p>
                    <button onClick={handleDataExport} className="btn btn-primary" style={{ margin: '0 auto' }}>
                      Download JSON
                    </button>
                  </div>

                  {/* Import */}
                  <div className="admin-backup-card">
                    <div style={{ color: 'var(--accent-purple-light)', marginBottom: 'var(--space-md)' }}>
                      <Upload size={40} style={{ margin: '0 auto' }} />
                    </div>
                    <h4>Restore from File</h4>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', margin: 'var(--space-sm) 0 var(--space-lg) 0' }}>
                      Upload a previously exported JSON backup file to instantly override and restore all data fields in your current browser session.
                    </p>
                    
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleDataImport} 
                      accept=".json" 
                      style={{ display: 'none' }} 
                    />
                    
                    <button 
                      onClick={() => fileInputRef.current.click()} 
                      className="btn btn-secondary" 
                      style={{ margin: '0 auto' }}
                    >
                      Upload JSON File
                    </button>
                  </div>

                </div>
              </div>
            )}

          </div>
        </main>
      </div>

    </div>
  );
}

export default AdminDashboard;
