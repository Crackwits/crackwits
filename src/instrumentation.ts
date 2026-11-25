/** Runs once when the server starts: validates the environment so a bad deploy fails immediately. */
export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    await import("./lib/env");
  }
}
