export const gamePath = "/writeups/kinetic-overcharge/";
export const fieldKitPath = `${gamePath}field-kit/` as const;

export const arenas = [
  "Overcharge", "Freefall", "Neon District", "Avalanche", "Orbit",
  "Reactor", "Rift", "Undertow", "Velocity", "Vertigo",
] as const;

export function arenaSlug(name: typeof arenas[number]) {
  return name.toLowerCase().replaceAll(" ", "-");
}
