// Vite publishes this data as a separate, cacheable asset. Node reads the same snapshot for tests.
const source = new URL("../data/programmes.json", import.meta.url);
async function readSource() {
  if (typeof document === "undefined") {
    return JSON.parse(await process.getBuiltinModule("node:fs/promises").readFile(source,"utf8"));
  }
  const response = await fetch(source);
  if (!response.ok) throw new Error("Course data unavailable");
  return response.json();
}
export const snapshot = await readSource();
