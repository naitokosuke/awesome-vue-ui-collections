import { computed, reactive, watch } from "vue";
import {
  parseSettings,
  sameSettings,
  sampleSessions,
  sampleSettings,
  type Session,
  type Settings,
  validateProfile,
} from "./model";

const STORAGE_KEY = "avc-example-settings";

/**
 * The account, shared by every library's build: `saved` is what Save stored, `draft` what the form
 * shows. Saved per viewer; the page works the same without storage.
 */
const stored = restore();
export const saved = reactive<Settings>(stored?.settings ?? sampleSettings());
export const draft = reactive<Settings>(copy(saved));
export const sessions = reactive<Session[]>(stored?.sessions ?? sampleSessions());

export const dirty = computed(() => !sameSettings(draft, saved));
export const errors = computed(() => validateProfile(draft.profile));
export const valid = computed(() => Object.keys(errors.value).length === 0);

watch([saved, sessions], () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ settings: saved, sessions }));
  } catch {}
});

function restore(): { settings: Settings; sessions: Session[] } | null {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    const settings = parseSettings(value?.settings);
    if (!settings || !Array.isArray(value.sessions)) return null;
    return { settings, sessions: value.sessions };
  } catch {
    return null;
  }
}

function copy(settings: Settings): Settings {
  return JSON.parse(JSON.stringify(settings));
}

/** Stores the draft; false (and nothing stored) while it has errors. */
export function save(): boolean {
  if (!valid.value) return false;
  Object.assign(saved, copy(draft));
  return true;
}

export function discard() {
  Object.assign(draft, copy(saved));
}

export function signOut(id: string) {
  const index = sessions.findIndex((session) => session.id === id);
  if (index !== -1) sessions.splice(index, 1);
}

/** Back to the sample account, as on a first visit. */
export function resetSettings() {
  Object.assign(saved, sampleSettings());
  discard();
  sessions.splice(0, sessions.length, ...sampleSessions());
}
