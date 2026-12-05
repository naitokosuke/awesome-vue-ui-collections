import { expect, test } from "vite-plus/test";
import { installedLicenses } from "./licenses.ts";

test("lists the installed dependencies with their license and its text", () => {
  const packages = installedLicenses(process.cwd());
  expect(packages.find((pkg) => pkg.name === "vue")).toMatchObject({
    license: "MIT",
    text: expect.stringMatching(/Copyright/),
    repository: "https://github.com/vuejs/core",
  });
  // Dependencies of dependencies too, but not the app's devDependencies.
  expect(packages.some((pkg) => pkg.name === "@vue/runtime-core")).toBe(true);
  expect(packages.some((pkg) => pkg.name === "typescript")).toBe(false);
});
