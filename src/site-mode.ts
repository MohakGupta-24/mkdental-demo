const origin = import.meta.env.MK_DENTAL_PUBLIC_ORIGIN?.trim();
const endpoint = import.meta.env.MK_DENTAL_CALLBACK_PATH?.trim();

function getPublicOrigin() {
  if (!origin) {
    if (endpoint) throw new Error('Set MK_DENTAL_PUBLIC_ORIGIN before enabling callback delivery.');
    return undefined;
  }
  const url = new URL(origin);
  if (url.protocol !== 'https:' || url.pathname !== '/' || url.username || url.password || url.search || url.hash) {
    throw new Error('MK_DENTAL_PUBLIC_ORIGIN must be a bare HTTPS origin.');
  }
  if (!endpoint || !/^\/(?!\/)[a-zA-Z0-9/_-]+$/.test(endpoint)) {
    throw new Error('Set MK_DENTAL_CALLBACK_PATH to a same-origin endpoint before building for launch.');
  }
  return url.origin;
}

export const publicOrigin = getPublicOrigin();
export const callbackPath = publicOrigin ? endpoint : undefined;

export function isPitchRoute(path: string) {
  return path.startsWith('/concepts/') || path.startsWith('/preview/') || path.startsWith('/404');
}
