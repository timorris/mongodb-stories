export function getEnvValue(envName: string): string | undefined {
  return import.meta.env[envName] || undefined;
}