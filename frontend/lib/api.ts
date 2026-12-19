export type ProjectStatus = 'Planned' | 'InProgress' | 'Completed';
export type EntryType = 'Material' | 'Reuse' | 'Waste';
export type MaterialCondition = 'Good' | 'NeedsRepair' | 'Unusable';
export type Project = { id: number; name: string; description?: string; location: string; startDate: string; status: ProjectStatus; createdAt: string; updatedAt: string; entryCount: number; reusedQuantityKg: number; wasteQuantityKg: number; estimatedCO2e: number | null };
export type Entry = { id: number; projectId: number; materialName: string; category: string; entryType: EntryType; quantity: number; unit: string; condition: MaterialCondition | null; wasteDestination: string | null; emissionFactorId: number | null; emissionFactorName: string | null; emissionFactorSource: string | null; estimatedCO2e: number | null; createdAt: string; updatedAt: string };
export type EmissionFactor = { id: number; materialName: string; unit: string; kgCO2ePerUnit: number; source: string; sourceReference?: string; sourceVersion?: string; isDemoData: boolean; isVerified: boolean };
export type EmissionFactorInput = Omit<EmissionFactor, 'id' | 'isDemoData' | 'isVerified'>;
export type EmissionFactorSyncResult = { version: string; added: number; updated: number; syncedAt: string };
const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:5000/api';
async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${apiBase}${path}`, { ...init, headers: { 'Content-Type': 'application/json', ...init?.headers }, cache: 'no-store', signal: init?.signal ?? AbortSignal.timeout(30_000) });
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === 'TimeoutError') throw new Error('Servern svarade inte inom 30 sekunder. Försök igen.');
    throw cause;
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.message ?? 'Det gick inte att spara informationen. Kontrollera anslutningen och försök igen.');
  }
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}
export const api = {
  projects: () => request<Project[]>('/projects'),
  project: (id: number) => request<Project>(`/projects/${id}`),
  createProject: (data: { name: string; description?: string; location: string; startDate: string; status: ProjectStatus }) => request<Project>('/projects', { method: 'POST', body: JSON.stringify(data) }),
  updateProject: (id: number, data: { name: string; description?: string; location: string; startDate: string; status: ProjectStatus }) => request<Project>(`/projects/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProject: (id: number) => request<void>(`/projects/${id}`, { method: 'DELETE' }),
  entries: (projectId: number) => request<Entry[]>(`/projects/${projectId}/entries`),
  createEntry: (projectId: number, data: Omit<Entry, 'id' | 'projectId' | 'emissionFactorName' | 'emissionFactorSource' | 'estimatedCO2e' | 'createdAt' | 'updatedAt'>) => request<Entry>(`/projects/${projectId}/entries`, { method: 'POST', body: JSON.stringify(data) }),
  updateEntry: (id: number, data: Omit<Entry, 'id' | 'projectId' | 'emissionFactorName' | 'emissionFactorSource' | 'estimatedCO2e' | 'createdAt' | 'updatedAt'>) => request<Entry>(`/entries/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteEntry: (id: number) => request<void>(`/entries/${id}`, { method: 'DELETE' }),
  factors: () => request<EmissionFactor[]>('/emission-factors'),
  syncFactors: () => request<EmissionFactorSyncResult>('/emission-factors/sync', { method: 'POST' }),
  createFactor: (data: EmissionFactorInput) => request<EmissionFactor>('/emission-factors', { method: 'POST', body: JSON.stringify(data) }),
  updateFactor: (id: number, data: EmissionFactorInput) => request<EmissionFactor>(`/emission-factors/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteFactor: (id: number) => request<void>(`/emission-factors/${id}`, { method: 'DELETE' }),
};
export const formatNumber = (n: number, digits = 0) => new Intl.NumberFormat('sv-SE', { maximumFractionDigits: digits }).format(n);
export function quantitySummary(items: { quantity: number; unit: string }[]) {
  if (!items.length) return '0 poster';
  const units = [...new Set(items.map((item) => item.unit))];
  if (units.length !== 1) return `${formatNumber(items.length)} poster`;
  return `${formatNumber(items.reduce((sum, item) => sum + item.quantity, 0), 1)} ${units[0]}`;
}
export const formatDate = (date: string) => new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(date));
export const statusLabel = (status: ProjectStatus) => ({ Planned: 'Planerat', InProgress: 'Pågående', Completed: 'Avslutat' })[status];
export const entryLabel = (type: EntryType) => ({ Material: 'Material', Reuse: 'Återbruk', Waste: 'Avfall' })[type];
