import { describe, expect, test } from "vite-plus/test";
import {
  parseSettings,
  passwordProblem,
  passwordStrength,
  sameSettings,
  sampleSettings,
  usage,
  validateProfile,
} from "./model";

describe("validateProfile", () => {
  const profile = sampleSettings().profile;

  test("accepts the sample profile", () => {
    expect(validateProfile(profile)).toEqual({});
  });

  test("asks for a name and a valid email", () => {
    expect(validateProfile({ ...profile, name: "  " })).toEqual({ name: "Enter your name" });
    expect(validateProfile({ ...profile, email: "" })).toEqual({ email: "Enter your email" });
    expect(validateProfile({ ...profile, email: "ada@" })).toEqual({ email: "Enter a valid email" });
    expect(validateProfile({ ...profile, email: "ada example.com" })).toEqual({ email: "Enter a valid email" });
  });
});

test("passwordStrength grows with length and kinds of characters", () => {
  expect(passwordStrength("")).toEqual({ score: 0, label: "Empty", tone: "gray" });
  expect(passwordStrength("abc").label).toBe("Weak");
  expect(passwordStrength("abcdefghijkl").label).toBe("Fair");
  expect(passwordStrength("Correct-Horse-42")).toEqual({ score: 100, label: "Strong", tone: "green" });
  expect(passwordStrength("abc").score).toBeLessThan(passwordStrength("abcdefghijkl").score);
});

test("passwordProblem needs the current password, a strong enough new one, and a match", () => {
  const form = { current: "old", next: "Correct-Horse-42", confirm: "Correct-Horse-42" };
  expect(passwordProblem(form)).toBeNull();
  expect(passwordProblem({ ...form, current: "" })).toBe("Enter your current password");
  expect(passwordProblem({ ...form, next: "short", confirm: "short" })).toBe("Choose a stronger password");
  expect(passwordProblem({ ...form, current: form.next })).toBe("Choose a password you haven't used");
  expect(passwordProblem({ ...form, confirm: "Correct-Horse-43" })).toBe("The passwords don't match");
});

test("usage is the rounded share of the plan's storage", () => {
  expect(usage("free")).toBe(70);
  expect(usage("pro")).toBe(3);
  expect(usage("team")).toBe(1);
});

test("sameSettings compares every field", () => {
  const changed = sampleSettings();
  changed.notifications["mentions:push"] = false;
  expect(sameSettings(sampleSettings(), sampleSettings())).toBe(true);
  expect(sameSettings(sampleSettings(), changed)).toBe(false);
});

describe("parseSettings", () => {
  test("round-trips saved settings", () => {
    const settings = sampleSettings();
    settings.profile.name = "Grace";
    settings.plan = "team";
    expect(parseSettings(JSON.parse(JSON.stringify(settings)))).toEqual(settings);
  });

  test("fills missing or wrong fields from the sample, and rejects what isn't settings", () => {
    const parsed = parseSettings({ profile: { name: "Grace", email: 3 }, plan: "gold" });
    expect(parsed?.profile.name).toBe("Grace");
    expect(parsed?.profile.email).toBe(sampleSettings().profile.email);
    expect(parsed?.plan).toBe("pro");
    expect(parsed?.notifications).toEqual(sampleSettings().notifications);
    expect(parseSettings(null)).toBeNull();
    expect(parseSettings({ plan: "pro" })).toBeNull();
  });
});
