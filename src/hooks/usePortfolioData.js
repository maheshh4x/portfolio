// src/hooks/usePortfolioData.js
// Custom React hook — fetches projects & certifications from Firestore
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, doc, onSnapshot, query, where } from 'firebase/firestore';
import { certificationsData, experienceData, projectsData, siteSettingsData } from '../portfolioData';

const sortByOrder = (items) => [...items].sort((left, right) => {
  const leftOrder = typeof left.order === 'number' ? left.order : Number.MAX_SAFE_INTEGER;
  const rightOrder = typeof right.order === 'number' ? right.order : Number.MAX_SAFE_INTEGER;
  return leftOrder - rightOrder;
});

const publicItems = (items) => items.filter(item => item.status !== 'draft');

export function usePortfolioData({ includeDrafts = false, includeMessages = false } = {}) {
  const [projects, setProjects]           = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState(null);
  const [settings, setSettings]           = useState(siteSettingsData);
  const [experience, setExperience]     = useState(experienceData);
  const [messages, setMessages]           = useState([]);

  useEffect(() => {
    let projectsReady = false;
    let certificationsReady = false;
    const markReady = () => {
      if (projectsReady && certificationsReady) setLoading(false);
    };
    const handleError = (err) => {
      console.error('Firestore fetch error:', err);
      setProjects(projectsData);
      setCertifications(certificationsData);
      setError(null);
      setLoading(false);
    };
    const projectsRef = includeDrafts ? collection(db, 'projects') : query(collection(db, 'projects'), where('status', '==', 'published'));
    const certificationsRef = includeDrafts ? collection(db, 'certifications') : query(collection(db, 'certifications'), where('status', '==', 'published'));
    const unsubscribeProjects = onSnapshot(projectsRef, (snapshot) => {
      const items = sortByOrder(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setProjects(items.length ? items : projectsData);
      projectsReady = true;
      markReady();
    }, handleError);
    const unsubscribeCertifications = onSnapshot(certificationsRef, (snapshot) => {
      const items = sortByOrder(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      setCertifications(items.length ? items : certificationsData);
      certificationsReady = true;
      markReady();
    }, handleError);
    const unsubscribeSettings = onSnapshot(doc(db, 'settings', 'site'), (snapshot) => {
      if (snapshot.exists()) setSettings({ ...siteSettingsData, ...snapshot.data() });
    }, handleError);
    const collections = [['experience', experienceData, setExperience]];
    const unsubscribers = collections.map(([name, fallback, setter]) => {
      const collectionRef = includeDrafts ? collection(db, name) : query(collection(db, name), where('status', '==', 'published'));
      return onSnapshot(collectionRef, snapshot => {
      const items = sortByOrder(snapshot.docs.map(item => ({ id: item.id, ...item.data() })));
      setter(includeDrafts ? (items.length ? items : fallback) : (items.length ? publicItems(items) : fallback));
      }, handleError);
    });
    if (includeMessages) unsubscribers.push(onSnapshot(collection(db, 'messages'), snapshot => {
      setMessages(snapshot.docs.map(item => ({ id: item.id, ...item.data() })).sort((left, right) => (right.timestamp?.seconds || 0) - (left.timestamp?.seconds || 0)));
    }, handleError));

    return () => {
      unsubscribeProjects();
      unsubscribeCertifications();
      unsubscribeSettings();
      unsubscribers.forEach(unsubscribe => unsubscribe());
    };
  }, [includeDrafts, includeMessages]);

  return { projects: includeDrafts ? projects : publicItems(projects), certifications: includeDrafts ? certifications : publicItems(certifications), experience, messages, settings, loading, error };
}
