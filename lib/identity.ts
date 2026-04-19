import { AnalyzeOutput } from "./schema";

export type ActionStatus = 'not_started' | 'in_progress' | 'completed';

export interface TrackedAction {
  id: string; // Title-based ID
  status: ActionStatus;
  updatedAt: string;
}

export interface ScoreHistory {
  score: number;
  timestamp: string;
}

export interface ClimateIdentity {
  sub: string;
  bestScore: number;
  lastScore: number;
  history: ScoreHistory[];
  trackedActions: TrackedAction[];
  lastUpdated: string;
}

const STORAGE_PREFIX = "climate_identity_";

export const identityUtils = {
  getIdentityKey: (sub: string) => `${STORAGE_PREFIX}${sub}`,

  getIdentity: (sub: string): ClimateIdentity | null => {
    if (typeof window === 'undefined') return null;
    const data = localStorage.getItem(identityUtils.getIdentityKey(sub));
    if (!data) return null;
    try {
      return JSON.parse(data);
    } catch {
      return null;
    }
  },

  saveIdentity: (identity: ClimateIdentity) => {
    if (typeof window === 'undefined') return;
    localStorage.setItem(identityUtils.getIdentityKey(identity.sub), JSON.stringify(identity));
  },

  initIdentity: (sub: string): ClimateIdentity => ({
    sub,
    bestScore: 0,
    lastScore: 0,
    history: [],
    trackedActions: [],
    lastUpdated: new Date().toISOString(), // dummy for now if needed
  }),

  recordResult: (sub: string, result: AnalyzeOutput): ClimateIdentity => {
    const existing = identityUtils.getIdentity(sub) || identityUtils.initIdentity(sub);
    const score = result.projected_score;
    
    const newHistory: ScoreHistory = {
      score,
      timestamp: new Date().toISOString(),
    };

    const updatedIdentity: ClimateIdentity = {
      ...existing,
      lastScore: score,
      bestScore: Math.max(existing.bestScore, score),
      history: [newHistory, ...existing.history].slice(0, 10), // Keep last 10
      lastUpdated: new Date().toISOString(),
    };

    identityUtils.saveIdentity(updatedIdentity);
    return updatedIdentity;
  },

  updateActionStatus: (sub: string, actionTitle: string, status: ActionStatus): ClimateIdentity => {
    const identity = identityUtils.getIdentity(sub) || identityUtils.initIdentity(sub);
    const existingActionIdx = identity.trackedActions.findIndex(a => a.id === actionTitle);
    
    const newAction: TrackedAction = {
      id: actionTitle,
      status,
      updatedAt: new Date().toISOString(),
    };

    const newTrackedActions = [...identity.trackedActions];
    if (existingActionIdx >= 0) {
      newTrackedActions[existingActionIdx] = newAction;
    } else {
      newTrackedActions.push(newAction);
    }

    const updatedIdentity = {
      ...identity,
      trackedActions: newTrackedActions,
      lastUpdated: new Date().toISOString(),
    };

    identityUtils.saveIdentity(updatedIdentity);
    return updatedIdentity;
  },

  clearIdentity: (sub: string) => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(identityUtils.getIdentityKey(sub));
    // Also clear session data for a full system reset
    localStorage.removeItem("climate_results");
    localStorage.removeItem("climate_input");
  }
};
