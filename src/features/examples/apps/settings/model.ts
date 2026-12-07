/** The account settings, as plain data and pure functions (no Vue, no storage). */
import type { KitOption, Tone } from "../../../../libs/kit";

export const SECTION_OPTIONS: KitOption[] = [
  { value: "profile", label: "Profile" },
  { value: "notifications", label: "Notifications" },
  { value: "security", label: "Security" },
  { value: "billing", label: "Billing" },
];

export const LANGUAGE_OPTIONS: KitOption[] = [
  { value: "en", label: "English" },
  { value: "ja", label: "日本語" },
  { value: "fr", label: "Français" },
  { value: "de", label: "Deutsch" },
];

export const TIMEZONE_OPTIONS: KitOption[] = [
  { value: "UTC", label: "UTC" },
  { value: "Europe/London", label: "London" },
  { value: "America/New_York", label: "New York" },
  { value: "Asia/Tokyo", label: "Tokyo" },
];

export const CHANNELS = [
  { id: "email", label: "Email" },
  { id: "push", label: "Push" },
] as const;
export type Channel = (typeof CHANNELS)[number]["id"];

export const EVENTS = [
  { id: "mentions", label: "Mentions" },
  { id: "comments", label: "Comments" },
  { id: "updates", label: "Product updates" },
  { id: "security", label: "Security alerts" },
] as const;
export type NotificationEvent = (typeof EVENTS)[number]["id"];

export type NotificationKey = `${NotificationEvent}:${Channel}`;

export const PLANS = [
  { id: "free", name: "Free", price: "$0 / month", storage: 2 },
  { id: "pro", name: "Pro", price: "$12 / month", storage: 50 },
  { id: "team", name: "Team", price: "$30 / month", storage: 200 },
] as const;
export type PlanId = (typeof PLANS)[number]["id"];

export interface Profile {
  name: string;
  email: string;
  bio: string;
  language: string;
  timezone: string;
  /** `YYYY-MM-DD`, or "" for none. */
  birthday: string;
}

/** What Save stores and Discard brings back. */
export interface Settings {
  profile: Profile;
  notifications: Record<NotificationKey, boolean>;
  plan: PlanId;
}

export interface Session {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export function sampleSettings(): Settings {
  const notifications = {} as Record<NotificationKey, boolean>;
  for (const event of EVENTS) {
    for (const channel of CHANNELS) {
      notifications[`${event.id}:${channel.id}`] = channel.id === "email" || event.id !== "updates";
    }
  }
  return {
    profile: {
      name: "Ada Lovelace",
      email: "ada@example.com",
      bio: "",
      language: "en",
      timezone: "Europe/London",
      birthday: "1815-12-10",
    },
    notifications,
    plan: "pro",
  };
}

export function sampleSessions(): Session[] {
  return [
    { id: "s1", device: "Firefox on macOS", location: "London", lastActive: "Now", current: true },
    { id: "s2", device: "Safari on iPhone", location: "London", lastActive: "2 hours ago", current: false },
    { id: "s3", device: "Chrome on Windows", location: "Paris", lastActive: "3 days ago", current: false },
  ];
}

/** Storage used, in GB, out of the plan's allowance. */
export const STORAGE_USED = 1.4;

export const planOf = (id: PlanId) => PLANS.find((plan) => plan.id === id)!;

/** Share of the plan's storage in use, 0–100. */
export const usage = (plan: PlanId) => Math.min(100, Math.round((STORAGE_USED / planOf(plan).storage) * 100));

export type ProfileErrors = Partial<Record<"name" | "email", string>>;

export function validateProfile(profile: Profile): ProfileErrors {
  const errors: ProfileErrors = {};
  if (!profile.name.trim()) errors.name = "Enter your name";
  if (!profile.email.trim()) errors.email = "Enter your email";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim())) errors.email = "Enter a valid email";
  return errors;
}

export interface Strength {
  /** 0–100. */
  score: number;
  label: string;
  tone: Tone;
}

/** A rough strength: length plus the kinds of characters used. */
export function passwordStrength(password: string): Strength {
  if (!password) return { score: 0, label: "Empty", tone: "gray" };
  const kinds = [/[a-z]/, /[A-Z]/, /\d/, /[^A-Za-z0-9]/].filter((kind) => kind.test(password)).length;
  const points = Math.min(password.length, 16) / 16 + kinds / 4;
  const score = Math.round(points * 50);
  if (password.length < 8 || score < 50) return { score, label: "Weak", tone: "red" };
  if (score < 80) return { score, label: "Fair", tone: "orange" };
  return { score, label: "Strong", tone: "green" };
}

export interface PasswordForm {
  current: string;
  next: string;
  confirm: string;
}

/** Why the new password can't be set yet, or null when it can. */
export function passwordProblem({ current, next, confirm }: PasswordForm): string | null {
  if (!current) return "Enter your current password";
  if (passwordStrength(next).label === "Weak") return "Choose a stronger password";
  if (next === current) return "Choose a password you haven't used";
  if (next !== confirm) return "The passwords don't match";
  return null;
}

/** Whether two settings differ in any field. */
export const sameSettings = (a: Settings, b: Settings) => JSON.stringify(a) === JSON.stringify(b);

/** Saved settings from storage, filled in from the sample where a field is missing; null if unusable. */
export function parseSettings(value: unknown): Settings | null {
  if (!value || typeof value !== "object") return null;
  const raw = value as Partial<Settings>;
  const sample = sampleSettings();
  if (!raw.profile || typeof raw.profile !== "object") return null;
  const profile = { ...sample.profile };
  for (const key of Object.keys(profile) as (keyof Profile)[]) {
    const field = (raw.profile as Partial<Profile>)[key];
    if (typeof field === "string") profile[key] = field;
  }
  const notifications = { ...sample.notifications };
  for (const key of Object.keys(notifications) as NotificationKey[]) {
    const flag = raw.notifications?.[key];
    if (typeof flag === "boolean") notifications[key] = flag;
  }
  const plan = PLANS.some((candidate) => candidate.id === raw.plan) ? raw.plan! : sample.plan;
  return { profile, notifications, plan };
}
