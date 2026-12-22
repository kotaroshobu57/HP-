export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
export function siteUrl(value: string) {
  if (!value.startsWith("/")) return value;
  const [path] = value.split(/[?#]/);
  const slash =
    basePath && !path.endsWith("/") && !path.includes(".") ? "/" : "";
  return basePath + path + slash + value.slice(path.length);
}
