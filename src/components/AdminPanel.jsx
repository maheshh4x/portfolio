import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { addDoc, collection, deleteDoc, doc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../firebase';
import { usePortfolioData } from '../hooks/usePortfolioData';
import { siteSettingsData } from '../portfolioData';
import { ArrowLeft } from 'lucide-react';

const emptyProject = { title: '', description: '', tags: '', link: '', gradient: '', logs: '', image: '', order: 1 };
const emptyCertification = { title: '', issuer: '', date: '', skills: '', image: '', gradient: '', order: 1 };
const emptyContent = { title: '', description: '', date: '', link: '', company: '', role: '', status: 'published', image: '', order: 1 };
const emptySite = siteSettingsData;

const toList = (value) => (Array.isArray(value) ? value : String(value || '').split(',')).map(item => String(item).trim()).filter(Boolean);
const fromList = (value) => Array.isArray(value) ? value.join(', ') : value || '';
const settingsToForm = (value) => ({
  hero: { ...value.hero, highlights: fromList(value.hero.highlights) },
  about: { ...value.about, stats: fromList(value.about.stats), education: (value.about.education || []).join('\n'), skills: (value.about.skills || []).join('\n') },
  contact: { ...value.contact },
});

const compressImage = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 1200 / image.width, 900 / image.height);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/jpeg', 0.78));
    };
    image.onerror = reject;
    image.src = reader.result;
  };
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

const AdminPanel = () => {
  const { projects, certifications, experience, messages, settings } = usePortfolioData({ includeDrafts: true, includeMessages: true });
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [type, setType] = useState('project');
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [siteImageFiles, setSiteImageFiles] = useState({});
  const [status, setStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const adminEmail = 'ymcb4416@gmail.com';
  const collectionNames = { project: 'projects', certification: 'certifications', experience: 'experience' };

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const records = type === 'project' ? projects : type === 'certification' ? certifications : experience;
  const resetForm = () => {
    setEditingId(null);
    setForm(type === 'project' ? emptyProject : type === 'certification' ? emptyCertification : type === 'site' ? settingsToForm(emptySite) : emptyContent);
    setImageFile(null);
    setSiteImageFiles({});
  };
  const changeType = (nextType) => {
    setType(nextType);
    setEditingId(null);
    setForm(nextType === 'project' ? emptyProject : nextType === 'certification' ? emptyCertification : nextType === 'site' ? settingsToForm(settings) : emptyContent);
    setImageFile(null);
    setSiteImageFiles({});
  };
  const updateField = (event) => setForm(previous => ({ ...previous, [event.target.name]: event.target.value }));

  const editRecord = (record) => {
    setEditingId(record.id);
    setForm({ ...record, tags: fromList(record.tags), skills: fromList(record.skills), logs: fromList(record.logs) });
    setImageFile(null);
    setSiteImageFiles({});
  };

  const editSite = () => {
    setType('site');
    setEditingId('site');
    setForm(settingsToForm(settings));
    setImageFile(null);
    setSiteImageFiles({});
  };

  const saveRecord = async (event) => {
    event.preventDefault();
    if (type !== 'site' && !form.title.trim()) return setStatus('A title is required.');
    setSaving(true);
    setStatus('');
    try {
      let image = form.image || '';
      if (imageFile) {
        image = await compressImage(imageFile);
        if (image.length > 900000) {
          throw new Error('This image is still too large. Please choose a smaller image.');
        }
      }
      let sitePayload;
      if (type === 'site') {
        const siteImages = { hero: form.hero.photo, about: form.about.photo, contact: form.contact.photo };
        for (const section of ['hero', 'about', 'contact']) {
          if (siteImageFiles[section]) siteImages[section] = await compressImage(siteImageFiles[section]);
          if (siteImages[section]?.length > 900000) throw new Error(`The ${section} image is too large. Please choose a smaller image.`);
        }
        sitePayload = {
          hero: { ...form.hero, photo: siteImages.hero, highlights: toList(form.hero.highlights) },
          about: { ...form.about, photo: siteImages.about, stats: toList(form.about.stats), education: form.about.education.split('\n').map(item => item.trim()).filter(Boolean), skills: form.about.skills.split('\n').map(item => item.trim()).filter(Boolean) },
          contact: { ...form.contact, photo: siteImages.contact },
        };
      }
      const payload = type === 'site' ? sitePayload : type === 'project'
        ? { title: form.title.trim(), description: form.description.trim(), tags: toList(form.tags), categories: toList(form.categories || form.tags), link: form.link.trim(), github: (form.github || '').trim(), gradient: form.gradient.trim(), logs: toList(form.logs), image, status: form.status || 'published', order: Number(form.order) || 1 }
        : type === 'certification'
          ? { title: form.title.trim(), issuer: form.issuer.trim(), date: form.date.trim(), skills: toList(form.skills), gradient: form.gradient.trim(), image, status: form.status, order: Number(form.order) || 1 }
          : { title: form.title.trim(), description: form.description.trim(), date: form.date.trim(), link: form.link.trim(), company: form.company.trim(), role: form.role.trim(), status: form.status, image, order: Number(form.order) || 1 };
      if (type === 'site') await setDoc(doc(db, 'settings', 'site'), payload);
      else if (editingId) await setDoc(doc(db, collectionNames[type], editingId), payload);
      else await addDoc(collection(db, collectionNames[type]), payload);
      setStatus('Saved. The public portfolio updates automatically.');
      resetForm();
    } catch (error) {
      console.error('Admin save failed:', error);
      setStatus(error.message || 'Could not save this record.');
    } finally {
      setSaving(false);
    }
  };

  const removeRecord = async (record) => {
    if (!window.confirm(`Delete ${record.title}?`)) return;
    try {
      await deleteDoc(doc(db, collectionNames[type], record.id));
      if (editingId === record.id) resetForm();
      setStatus('Deleted.');
    } catch (error) {
      setStatus(error.message || 'Could not delete this record.');
    }
  };

  const removeMessage = async (message) => {
    if (!window.confirm(`Delete the message from ${message.name}?`)) return;
    await deleteDoc(doc(db, 'messages', message.id));
  };

  const markMessage = async (message, read) => {
    await updateDoc(doc(db, 'messages', message.id), { read });
  };

  const publishExisting = async () => {
    const recordGroups = [['project', projects], ['certification', certifications], ['experience', experience]];
    await Promise.all(recordGroups.flatMap(([kind, recordsForKind]) => recordsForKind.filter(record => !record.status).map(record => setDoc(doc(db, collectionNames[kind], record.id), { ...record, status: 'published' }, { merge: true }))));
    setStatus('Existing records were marked published.');
  };

  return (
    <section id="admin" className="admin-page">
      <header className="admin-header">
        <a href="/" className="admin-back-link"><ArrowLeft size={18} aria-hidden="true" /> Back to portfolio</a>
        <span className="admin-brand">Portfolio Editor</span>
      </header>
      <div className="container admin-container">
        <h2 className="section-title">Portfolio Editor</h2>
        {!user ? (
          <form className="glass-panel" onSubmit={async (event) => {
            event.preventDefault();
            try {
              const credential = await signInWithEmailAndPassword(auth, email, password);
              if (credential.user.email !== adminEmail) {
                await signOut(auth);
                throw new Error('This account is not authorized to manage the portfolio.');
              }
              setStatus('');
            }
            catch (error) { setStatus(error.message || 'Sign-in failed.'); }
          }} style={{ maxWidth: '460px', margin: '0 auto', padding: '2rem', display: 'grid', gap: '1rem' }}>
            <p style={{ color: 'var(--text-muted)' }}>Sign in to manage your portfolio content.</p>
            <input aria-label="Admin email" type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="Admin email" required />
            <input aria-label="Admin password" type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="Password" required />
            <button className="btn-primary" type="submit">Sign In</button>
            <button type="button" className="btn-outline" onClick={async () => { try { await sendPasswordResetEmail(auth, email); setStatus('Password reset email sent.'); } catch (error) { setStatus(error.message || 'Enter your email first.'); } }}>Forgot password?</button>
            {status && <p role="alert" style={{ color: 'var(--primary-glow)' }}>{status}</p>}
          </form>
        ) : (
          <>
          <div className="analytics-grid">
            {[['Projects', projects.length, 'published'], ['Certifications', certifications.length, 'credentials'], ['Messages', messages.length, `${messages.filter(message => !message.read).length} unread`], ['Drafts', [...projects, ...certifications, ...experience].filter(item => item.status === 'draft').length, 'private content']].map(([label, value, detail]) => <div className="glass-panel analytics-card" key={label}><span>{label}</span><strong>{value}</strong><small>{detail}</small></div>)}
          </div>
          {messages.length > 0 && <section className="messages-panel">
            <div className="messages-heading"><div><span className="site-preview-label">Inbox</span><h3>Recent messages</h3></div><span>{messages.filter(message => !message.read).length} unread</span></div>
            <div className="message-list">{messages.slice(0, 8).map(message => <article className={`glass-panel message-card ${message.read ? '' : 'message-unread'}`} key={message.id}><div><strong>{message.name}</strong><a href={`mailto:${message.email}`}>{message.email}</a><p>{message.message}</p></div><div className="message-actions"><button className="btn-outline" type="button" onClick={() => markMessage(message, !message.read)}>{message.read ? 'Mark unread' : 'Mark read'}</button><button className="btn-outline" type="button" onClick={() => removeMessage(message)}>Delete</button></div></article>)}</div>
          </section>}
          <div className={`admin-layout ${type === 'site' ? 'site-editor-layout' : ''}`} style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(280px, 1.4fr)', gap: '2rem', alignItems: 'start' }}>
            <form className="glass-panel admin-form" onSubmit={saveRecord} style={{ padding: '2rem', display: 'grid', gap: '1rem' }}>
              <div className="editor-tabs">
                <button type="button" className={type === 'project' ? 'btn-primary' : 'btn-outline'} onClick={() => changeType('project')}>Projects</button>
                <button type="button" className={type === 'certification' ? 'btn-primary' : 'btn-outline'} onClick={() => changeType('certification')}>Certifications</button>
                <button type="button" className={type === 'experience' ? 'btn-primary' : 'btn-outline'} onClick={() => changeType('experience')}>Experience</button>
                <button type="button" className={type === 'site' ? 'btn-primary' : 'btn-outline'} onClick={() => changeType('site')}>Site Content</button>
              </div>
              <button type="button" className="btn-outline" onClick={publishExisting}>Publish existing records</button>
              <h3>{type === 'site' ? 'Edit all public sections' : editingId ? 'Edit record' : `New ${type}`}</h3>
              {type === 'site' ? <>
                <h4>Hero</h4>
                <input value={form.hero.name} onChange={event => setForm({ ...form, hero: { ...form.hero, name: event.target.value } })} placeholder="First name" />
                <input value={form.hero.lastName} onChange={event => setForm({ ...form, hero: { ...form.hero, lastName: event.target.value } })} placeholder="Last name" />
                <input value={form.hero.subtitle} onChange={event => setForm({ ...form, hero: { ...form.hero, subtitle: event.target.value } })} placeholder="Hero subtitle" />
                <input value={form.hero.highlights} onChange={event => setForm({ ...form, hero: { ...form.hero, highlights: event.target.value } })} placeholder="Highlights separated by commas" />
                <input value={form.hero.availability} onChange={event => setForm({ ...form, hero: { ...form.hero, availability: event.target.value } })} placeholder="Availability label" />
                <input value={form.hero.resumeLink} onChange={event => setForm({ ...form, hero: { ...form.hero, resumeLink: event.target.value } })} placeholder="Resume URL" type="url" />
                <label>Hero photo<input type="file" accept="image/*" onChange={event => setSiteImageFiles({ ...siteImageFiles, hero: event.target.files?.[0] || null })} /></label>
                <h4>About</h4>
                <input value={form.about.title} onChange={event => setForm({ ...form, about: { ...form.about, title: event.target.value } })} placeholder="About section title" />
                <input value={form.about.heading} onChange={event => setForm({ ...form, about: { ...form.about, heading: event.target.value } })} placeholder="About heading" />
                <textarea value={form.about.bio} onChange={event => setForm({ ...form, about: { ...form.about, bio: event.target.value } })} placeholder="About bio" rows="4" />
                <input value={form.about.stats} onChange={event => setForm({ ...form, about: { ...form.about, stats: event.target.value } })} placeholder="Stats: value|label, value|label" />
                <textarea value={form.about.education} onChange={event => setForm({ ...form, about: { ...form.about, education: event.target.value } })} placeholder="Education: institution|degree|score|year (one per line)" rows="4" />
                <textarea value={form.about.skills} onChange={event => setForm({ ...form, about: { ...form.about, skills: event.target.value } })} placeholder="Skills: category|item, item|icon (one per line)" rows="4" />
                <label>About photo<input type="file" accept="image/*" onChange={event => setSiteImageFiles({ ...siteImageFiles, about: event.target.files?.[0] || null })} /></label>
                <h4>Contact</h4>
                <input value={form.contact.title} onChange={event => setForm({ ...form, contact: { ...form.contact, title: event.target.value } })} placeholder="Contact section title" />
                <input value={form.contact.heading} onChange={event => setForm({ ...form, contact: { ...form.contact, heading: event.target.value } })} placeholder="Contact heading" />
                <input value={form.contact.email} onChange={event => setForm({ ...form, contact: { ...form.contact, email: event.target.value } })} placeholder="Email" type="email" />
                <input value={form.contact.phone} onChange={event => setForm({ ...form, contact: { ...form.contact, phone: event.target.value } })} placeholder="Phone" />
                <input value={form.contact.location} onChange={event => setForm({ ...form, contact: { ...form.contact, location: event.target.value } })} placeholder="Location" />
                <input value={form.contact.github} onChange={event => setForm({ ...form, contact: { ...form.contact, github: event.target.value } })} placeholder="GitHub URL" type="url" />
                <input value={form.contact.linkedin} onChange={event => setForm({ ...form, contact: { ...form.contact, linkedin: event.target.value } })} placeholder="LinkedIn URL" type="url" />
                <label>Contact photo<input type="file" accept="image/*" onChange={event => setSiteImageFiles({ ...siteImageFiles, contact: event.target.files?.[0] || null })} /></label>
              </> : type === 'project' ? <>
              <input name="title" value={form.title} onChange={updateField} placeholder="Title" required />
                <textarea name="description" value={form.description} onChange={updateField} placeholder="Description" rows="4" />
                <input name="tags" value={form.tags} onChange={updateField} placeholder="Tags, separated by commas" />
                <input name="categories" value={form.categories || ''} onChange={updateField} placeholder="Categories, separated by commas" />
                <input name="link" value={form.link} onChange={updateField} placeholder="Live project URL" type="url" />
                <input name="github" value={form.github || ''} onChange={updateField} placeholder="GitHub URL" type="url" />
                <input name="logs" value={form.logs} onChange={updateField} placeholder="Demo logs, separated by commas" />
              </> : type === 'certification' ? <>
              <input name="title" value={form.title} onChange={updateField} placeholder="Title" required />
                <input name="issuer" value={form.issuer} onChange={updateField} placeholder="Issuer" />
                <input name="date" value={form.date} onChange={updateField} placeholder="Date" />
                <input name="skills" value={form.skills} onChange={updateField} placeholder="Skills, separated by commas" />
              </> : <>
                <input name="title" value={form.title} onChange={updateField} placeholder="Title" required />
                <input name="role" value={form.role} onChange={updateField} placeholder="Role" />
                <input name="company" value={form.company} onChange={updateField} placeholder="Company" />
                <input name="date" value={form.date} onChange={updateField} placeholder="Date or date range" />
                <textarea name="description" value={form.description} onChange={updateField} placeholder="Description" rows="4" />
                <input name="link" value={form.link} onChange={updateField} placeholder="Link (optional)" type="url" />
              </>}
              {type !== 'site' && <select name="status" value={form.status || 'published'} onChange={updateField}><option value="published">Published</option><option value="draft">Draft</option></select>}
              <input name="gradient" value={form.gradient} onChange={updateField} placeholder="CSS gradient (optional)" />
              <input name="order" value={form.order} onChange={updateField} type="number" min="1" placeholder="Display order" />
              <label>Photo or certificate image<input type="file" accept="image/*" onChange={event => setImageFile(event.target.files?.[0] || null)} /></label>
              {form.image && !imageFile && <img src={form.image} alt="Current record" style={{ maxHeight: '120px', objectFit: 'contain' }} />}
              <div style={{ display: 'flex', gap: '0.75rem' }}><button className="btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save'}</button>{editingId && <button className="btn-outline" type="button" onClick={resetForm}>Cancel</button>}</div>
              {status && <p role="status" style={{ color: 'var(--secondary)' }}>{status}</p>}
              <button className="btn-outline" type="button" onClick={() => signOut(auth)}>Sign Out</button>
            </form>
            <div className="admin-records" style={{ display: 'grid', gap: '1rem' }}>
              <button type="button" className="glass-panel editor-site-card" onClick={editSite}>Edit Hero, About & Contact</button>
              {type === 'site' && <div className="site-preview-stack">
                <p className="site-preview-label">Live content preview</p>
                <article className="glass-panel site-preview-card">
                  {form.hero.photo && <img src={form.hero.photo} alt="" />}
                  <div><span>HERO</span><h3>{form.hero.name} {form.hero.lastName}</h3><p>{form.hero.subtitle}</p><strong>{form.hero.highlights}</strong></div>
                </article>
                <article className="glass-panel site-preview-card">
                  {form.about.photo && <img src={form.about.photo} alt="" />}
                  <div><span>ABOUT</span><h3>{form.about.heading}</h3><p>{form.about.bio}</p><strong>{form.about.stats}</strong></div>
                </article>
                <article className="glass-panel site-preview-card">
                  {form.contact.photo && <img src={form.contact.photo} alt="" />}
                  <div><span>CONTACT</span><h3>{form.contact.heading}</h3><p>{form.contact.email}</p><strong>{form.contact.location}</strong></div>
                </article>
              </div>}
              {type !== 'site' && records.map(record => <div key={record.id} className="glass-panel" style={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                {record.image && <img src={record.image} alt="" style={{ width: '64px', height: '64px', objectFit: 'cover', borderRadius: '8px' }} />}
                <div style={{ flex: 1 }}><strong>{record.title}</strong><p style={{ color: 'var(--text-muted)', margin: 0 }}>{type === 'project' ? record.link || 'No live link' : record.issuer}</p></div>
                <button className="btn-outline" type="button" onClick={() => editRecord(record)}>Edit</button>
                <button className="btn-outline" type="button" onClick={() => removeRecord(record)}>Delete</button>
              </div>)}
            </div>
          </div>
          </>
        )}
      </div>
    </section>
  );
};

export default AdminPanel;
