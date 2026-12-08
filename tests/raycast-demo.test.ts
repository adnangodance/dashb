import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { filterDemoProducts } from "../src/app/landing/raycast-demo.ts";

test("example catalog combines state eligibility with the ordering pathway", () => {
  assert.deepEqual(filterDemoProducts("", "503A", "CA").map(item => item.id), ["nad", "glutathione"]);
  assert.deepEqual(filterDemoProducts("", "503A", "NY").map(item => item.id), ["nad", "trimix"]);
  assert.deepEqual(filterDemoProducts("", "503B", "NY").map(item => item.id), ["testosterone"]);
  assert.deepEqual(filterDemoProducts("testosterone", "503A", "NY"), []);
});

test("search tolerates whitespace and case, matches categories, and returns a real empty state", () => {
  assert.deepEqual(filterDemoProducts("  nAd+  ", "503A", "FL").map(item => item.id), ["nad"]);
  assert.deepEqual(filterDemoProducts("wellness", "503A", "FL").map(item => item.id), ["nad", "glutathione"]);
  assert.deepEqual(filterDemoProducts("glutathione", "503A", "NY"), []);
  assert.deepEqual(filterDemoProducts("unmatched", "503B", "FL"), []);
  assert.deepEqual(filterDemoProducts("", "503A", "ZZ"), []);
});

test("coverage snapshot includes 50 states and DC, using named pharmacies from the public directory", () => {
  const directory = JSON.parse(readFileSync(new URL("../src/app/landing/raycast-network.json", import.meta.url), "utf8"));
  const partners = Object.values(directory.states) as string[][];
  assert.equal(partners.length, 51);
  assert.equal(new Set(partners.flat()).size, 17);
  assert.deepEqual(directory.states.DC, ["1st Choice Compounding Pharmacy", "Galleria Medical Pharmacy"]);
  assert.equal(directory.states.FL.length, 16);
  assert.equal(directory.states.CA.length, 5);
  assert.ok(partners.flat().every(name => !/^Pharmacy [A-Z]+$/.test(name)));
  assert.equal(directory.source, "https://scriptlinkrx.com/pharmacies");
});
