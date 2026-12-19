'use client';

import { useRef, useState, type FormEvent } from 'react';
import { FolderPlus, Pencil, X } from 'lucide-react';
import { api, type Project, type ProjectStatus } from '@/lib/api';
import { useDialogAccessibility } from '@/lib/useDialogAccessibility';
import styles from './ProjectCreateDialog.module.css';

export function ProjectCreateDialog({ onClose, onCreated, project }: { onClose: () => void; onCreated: (project: Project) => void; project?: Project }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const dialogRef = useRef<HTMLElement>(null);
  useDialogAccessibility(dialogRef, onClose);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError('');
    const data = new FormData(event.currentTarget);
    try {
      const payload = {
        name: String(data.get('name')),
        description: String(data.get('description') || ''),
        location: String(data.get('location')),
        startDate: String(data.get('startDate')),
        status: String(data.get('status')) as ProjectStatus,
      };
      const saved = project ? await api.updateProject(project.id, payload) : await api.createProject(payload);
      onCreated(saved);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Projektet kunde inte sparas. Kontrollera uppgifterna och försök igen.');
    } finally {
      setSaving(false);
    }
  }

  const today = new Date();
  const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  return (
    <div className={styles.backdrop} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section ref={dialogRef} tabIndex={-1} className={`${styles.dialog} ${project ? styles.editDialog : ''}`} role="dialog" aria-modal="true" aria-labelledby="create-project-title" aria-describedby="create-project-description">
        <header className={styles.header}>
          <div className={styles.headingIcon}>{project ? <Pencil size={18} aria-hidden="true" /> : <FolderPlus size={20} aria-hidden="true" />}</div>
          <div className={styles.headingCopy}>
            <h2 id="create-project-title">{project ? 'Redigera projekt' : 'Skapa projekt'}</h2>
            <p id="create-project-description">{project ? `?ndra uppgifterna f?r ${project.name}.` : 'Fyll i grunduppgifterna f?r byggprojektet.'}</p>
          </div>
          <button type="button" className={styles.close} onClick={onClose} aria-label="Stäng"><X size={19} /></button>
        </header>

        <form className={styles.form} onSubmit={submit}>
          <div className={styles.fields}>
            <label className={`${styles.field} ${styles.full}`} htmlFor="project-name">
              Projektnamn <span aria-hidden="true">*</span>
              <input id="project-name" name="name" required minLength={2} maxLength={160} placeholder="Till exempel Kontorsrenovering" defaultValue={project?.name} />
            </label>
            <label className={`${styles.field} ${styles.full}`} htmlFor="project-description">
              Beskrivning <small>Valfritt</small>
              <textarea id="project-description" name="description" maxLength={2000} placeholder="Vad omfattar projektet?" defaultValue={project?.description} />
            </label>
            <label className={styles.field} htmlFor="project-location">
              Plats <span aria-hidden="true">*</span>
              <input id="project-location" name="location" required minLength={2} placeholder="Ort eller adress" defaultValue={project?.location} />
            </label>
            <label className={styles.field} htmlFor="project-start">
              Startdatum <span aria-hidden="true">*</span>
              <input id="project-start" name="startDate" type="date" required defaultValue={project?.startDate.slice(0, 10) ?? localToday} />
            </label>
            <label className={`${styles.field} ${styles.full}`} htmlFor="project-status">
              Status
              <select id="project-status" name="status" defaultValue={project?.status ?? 'Planned'}>
                <option value="Planned">Planerat</option>
                <option value="InProgress">Pågående</option>
                <option value="Completed">Avslutat</option>
              </select>
            </label>
          </div>

          {error && <div className={styles.error} role="alert">{error}</div>}
          <footer className={styles.actions}>
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={saving}>Avbryt</button>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Sparar...' : project ? 'Spara ändringar' : 'Skapa projekt'}</button>
          </footer>
        </form>
      </section>
    </div>
  );
}
