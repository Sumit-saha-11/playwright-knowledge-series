export default async function globalSetup(config) {
  const baseURL = config.projects[0].use.baseURL ?? config.use.baseURL;

  if (!baseURL) {
    throw new Error('Set a baseURL in the Day 12 Playwright config.');
  }

  const response = await fetch(new URL('/client/', baseURL));

  if (!response.ok) {
    throw new Error(
      `Practice app preflight failed: ${response.status} ${response.statusText}`,
    );
  }
}
