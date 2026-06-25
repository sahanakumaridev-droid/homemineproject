/**
 * "Sign in with Google" via Google Identity Services — loads the GSI script
 * once, renders Google's own button into a target element, and decodes the
 * returned ID token client-side (no backend call needed for this simple,
 * UI-only sign-in).
 */
import type { GoogleProfile } from '@/lib/store/authStore';

const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID;

/** True once a real Client ID is set — drives whether the Sign In UI shows at all. */
export const isGoogleSignInConfigured = !!CLIENT_ID && !CLIENT_ID.startsWith('your_');

let gsiPromise: Promise<void> | null = null;

function loadGsiScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if ((window as any).google?.accounts?.id) return Promise.resolve();
  if (gsiPromise) return gsiPromise;

  gsiPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Google Identity Services failed to load'));
    document.head.appendChild(script);
  });

  return gsiPromise;
}

/** Decode the (already-verified-by-Google) JWT payload — no signature check needed client-side. */
function decodeIdToken(token: string): GoogleProfile {
  const payload = token.split('.')[1];
  const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
  const claims = JSON.parse(json);
  return { name: claims.name, email: claims.email, picture: claims.picture };
}

/**
 * Render Google's own "Sign in with Google" button into `el`. Calls
 * `onSignIn` with the decoded profile once the user completes the flow.
 */
export async function renderGoogleSignInButton(el: HTMLElement, onSignIn: (profile: GoogleProfile) => void) {
  if (!CLIENT_ID || CLIENT_ID.startsWith('your_')) {
    el.innerHTML =
      '<p class="text-sm text-red-500 text-center">Google sign-in isn\'t configured yet — set a real NEXT_PUBLIC_GOOGLE_OAUTH_CLIENT_ID in .env.local.</p>';
    return;
  }

  await loadGsiScript();
  const google = (window as any).google;

  google.accounts.id.initialize({
    client_id: CLIENT_ID,
    callback: (response: { credential: string }) => onSignIn(decodeIdToken(response.credential)),
  });

  google.accounts.id.renderButton(el, { theme: 'outline', size: 'large', shape: 'pill', width: 280 });
}
