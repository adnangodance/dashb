// Illustrative products, not live inventory. No prices, prescriptions, or orders are submitted.
export type DemoPathway = "503A" | "503B";
export type DemoMode = "catalog" | "prescribe" | "tracking";

export const demoProducts = [
  { id: "nad", name: "NAD+", detail: "Injection · patient-specific", category: "Wellness", image: "Product-image-1.png", pathway: "503A", states: ["FL", "TX", "CA", "NY"] },
  { id: "glutathione", name: "Glutathione", detail: "Injection · patient-specific", category: "Wellness", image: "Product-image-6.png", pathway: "503A", states: ["FL", "TX", "CA"] },
  { id: "trimix", name: "Tri-Mix", detail: "Injection · patient-specific", category: "Sexual health", image: "Product-image-2.png", pathway: "503A", states: ["FL", "TX", "NY"] },
  { id: "testosterone", name: "Testosterone Cypionate", detail: "Injection · office-use", category: "Hormone therapy", image: "testosterone", pathway: "503B", states: ["FL", "TX", "CA", "NY"] },
] as const;

export type DemoProduct = typeof demoProducts[number];

export function filterDemoProducts(query: string, pathway: DemoPathway, state: string): DemoProduct[] {
  const search = query.trim().toLowerCase();
  return demoProducts.filter(product => product.pathway === pathway && (product.states as readonly string[]).includes(state) && `${product.name} ${product.category}`.toLowerCase().includes(search));
}
