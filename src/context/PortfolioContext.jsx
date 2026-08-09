/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { defaultData } from '../data/defaultData';
import { storage, generateId, shouldResetData } from '../utils/storage';

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [data, setData] = useState(() => {
    // Run migration check first — if version bumped, clears stale localStorage
    const wasReset = shouldResetData();

    // If data was just reset (version bump), always use fresh defaultData
    if (wasReset) {
      return { ...defaultData };
    }

    // Load saved data from localStorage
    const saved = storage.get('portfolio_data');
    if (saved) {
      // Always use defaultData.projects as the source of truth for the projects list.
      // Admin edits (title, description etc.) are merged in on top by matching id.
      // This means new projects added to defaultData always appear automatically.
      const mergedProjects = defaultData.projects.map((defaultProject) => {
        const savedProject = (saved.projects || []).find((p) => p.id === defaultProject.id);
        return savedProject ? { ...defaultProject, ...savedProject } : defaultProject;
      });

      return {
        ...defaultData,
        ...saved,
        // Use merged projects (defaultData as base + admin edits patched in)
        projects: mergedProjects,
        // Deep merge profile & settings so new default fields aren't lost
        profile: { ...defaultData.profile, ...saved.profile },
        settings: { ...defaultData.settings, ...saved.settings },
      };
    }

    return { ...defaultData };
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return !!sessionStorage.getItem('admin_auth');
  });

  // Persist data to localStorage whenever it changes
  useEffect(() => {
    storage.set('portfolio_data', data);
  }, [data]);

  // Simple hash function for password comparison (client-side security layer)
  const hashPassword = async (pwd) => {
    const encoder = new TextEncoder();
    const data = encoder.encode(pwd + '_portfolio_salt_2026');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  // Auth — uses hash comparison for stored passwords, falls back to plain text for initial setup
  const login = useCallback(async (password) => {
    const storedPassword = data.settings.adminPassword;
    
    // Direct comparison for initial/plain-text passwords
    if (password === storedPassword) {
      setIsAdmin(true);
      const token = Date.now().toString(36) + Math.random().toString(36).substring(2);
      sessionStorage.setItem('admin_auth', token);
      return true;
    }
    
    // Hash comparison for hashed passwords
    try {
      const inputHash = await hashPassword(password);
      if (inputHash === storedPassword) {
        setIsAdmin(true);
        const token = Date.now().toString(36) + Math.random().toString(36).substring(2);
        sessionStorage.setItem('admin_auth', token);
        return true;
      }
    } catch { /* crypto API not available, skip */ }
    
    return false;
  }, [data.settings.adminPassword]);

  const logout = useCallback(() => {
    setIsAdmin(false);
    sessionStorage.removeItem('admin_auth');
  }, []);

  // Profile
  const updateProfile = useCallback((updates) => {
    setData(prev => ({
      ...prev,
      profile: { ...prev.profile, ...updates }
    }));
  }, []);

  // Skills CRUD
  const addSkill = useCallback((skill) => {
    setData(prev => ({
      ...prev,
      skills: [...prev.skills, { ...skill, id: generateId() }]
    }));
  }, []);

  const updateSkill = useCallback((id, updates) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.map(s => s.id === id ? { ...s, ...updates } : s)
    }));
  }, []);

  const deleteSkill = useCallback((id) => {
    setData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s.id !== id)
    }));
  }, []);

  // Projects CRUD
  const addProject = useCallback((project) => {
    setData(prev => ({
      ...prev,
      projects: [...prev.projects, { ...project, id: generateId() }]
    }));
  }, []);

  const updateProject = useCallback((id, updates) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.map(p => p.id === id ? { ...p, ...updates } : p)
    }));
  }, []);

  const deleteProject = useCallback((id) => {
    setData(prev => ({
      ...prev,
      projects: prev.projects.filter(p => p.id !== id)
    }));
  }, []);

  // Experience CRUD
  const addExperience = useCallback((exp) => {
    setData(prev => ({
      ...prev,
      experience: [...prev.experience, { ...exp, id: generateId() }]
    }));
  }, []);

  const updateExperience = useCallback((id, updates) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.map(e => e.id === id ? { ...e, ...updates } : e)
    }));
  }, []);

  const deleteExperience = useCallback((id) => {
    setData(prev => ({
      ...prev,
      experience: prev.experience.filter(e => e.id !== id)
    }));
  }, []);

  // Testimonials CRUD
  const addTestimonial = useCallback((testimonial) => {
    setData(prev => ({
      ...prev,
      testimonials: [...prev.testimonials, { ...testimonial, id: generateId() }]
    }));
  }, []);

  const updateTestimonial = useCallback((id, updates) => {
    setData(prev => ({
      ...prev,
      testimonials: prev.testimonials.map(t => t.id === id ? { ...t, ...updates } : t)
    }));
  }, []);

  const deleteTestimonial = useCallback((id) => {
    setData(prev => ({
      ...prev,
      testimonials: prev.testimonials.filter(t => t.id !== id)
    }));
  }, []);

  // Services CRUD
  const addService = useCallback((service) => {
    setData(prev => ({
      ...prev,
      services: [...(prev.services || []), { ...service, id: generateId() }]
    }));
  }, []);

  const updateService = useCallback((id, updates) => {
    setData(prev => ({
      ...prev,
      services: (prev.services || []).map(s => s.id === id ? { ...s, ...updates } : s)
    }));
  }, []);

  const deleteService = useCallback((id) => {
    setData(prev => ({
      ...prev,
      services: (prev.services || []).filter(s => s.id !== id)
    }));
  }, []);

  // Settings
  const updateSettings = useCallback((updates) => {
    setData(prev => ({
      ...prev,
      settings: { ...prev.settings, ...updates }
    }));
  }, []);

  // Reset to defaults
  const resetData = useCallback(() => {
    setData({ ...defaultData });
  }, []);

  const value = {
    ...data,
    isAdmin,
    login,
    logout,
    updateProfile,
    addSkill, updateSkill, deleteSkill,
    addProject, updateProject, deleteProject,
    addExperience, updateExperience, deleteExperience,
    addTestimonial, updateTestimonial, deleteTestimonial,
    addService, updateService, deleteService,
    updateSettings,
    resetData
  };

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
