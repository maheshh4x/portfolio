import { addDoc, collection, deleteDoc, doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

export const contentCollections = {
  projects: 'projects',
  certifications: 'certifications',
  experience: 'experience',
};

export const saveContent = (collectionName, id, payload) => id
  ? setDoc(doc(db, collectionName, id), payload)
  : addDoc(collection(db, collectionName), payload);

export const removeContent = (collectionName, id) => deleteDoc(doc(db, collectionName, id));

export const saveSiteSettings = (payload) => setDoc(doc(db, 'settings', 'site'), payload, { merge: true });
