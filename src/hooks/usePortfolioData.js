// src/hooks/usePortfolioData.js
// Custom React hook — fetches projects & certifications from Firestore
import { useState, useEffect } from 'react';
import { db } from '../firebase';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';

export function usePortfolioData() {
  const [projects, setProjects]           = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [loading, setLoading]             = useState(true);
  const [error, setError]                 = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        // Fetch projects (ordered by a numeric 'order' field if present)
        const projectsQuery = query(collection(db, 'projects'), orderBy('order'));
        const projectsSnap  = await getDocs(projectsQuery);
        const projectsList  = projectsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        // Fetch certifications
        const certsQuery = query(collection(db, 'certifications'), orderBy('order'));
        const certsSnap  = await getDocs(certsQuery);
        const certsList  = certsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));

        setProjects(projectsList);
        setCertifications(certsList);
      } catch (err) {
        console.error('Firestore fetch error:', err);
        setError(err.message || 'Failed to load portfolio data.');
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  return { projects, certifications, loading, error };
}
