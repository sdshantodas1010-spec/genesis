import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut as fbSignOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleAuthProvider = new GoogleAuthProvider();

let currentUser: User | null = null;
let currentIdToken = '';
const listeners = new Set<(state: { user: User | null; token: string }) => void>();

onAuthStateChanged(auth, async (user) => {
  currentUser = user;
  currentIdToken = user ? await user.getIdToken().catch(() => '') : '';
  listeners.forEach((fn) => {
    try {
      fn({ user: currentUser, token: currentIdToken });
    } catch (_) {}
  });
});

async function signInWithGoogle() {
  const result = await signInWithPopup(auth, googleAuthProvider);
  currentUser = result.user;
  currentIdToken = await result.user.getIdToken();
  return { user: currentUser, token: currentIdToken };
}

async function signOut() {
  await fbSignOut(auth);
  currentUser = null;
  currentIdToken = '';
}

async function getIdToken() {
  if (!auth.currentUser) return '';
  currentIdToken = await auth.currentUser.getIdToken();
  return currentIdToken;
}

function getUser() {
  return currentUser
    ? {
        uid: currentUser.uid,
        email: currentUser.email || '',
        displayName: currentUser.displayName || '',
        photoURL: currentUser.photoURL || '',
      }
    : null;
}

function onChange(fn: (state: { user: User | null; token: string }) => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

(window as any).GEBAuth = {
  signInWithGoogle,
  signOut,
  getIdToken,
  getUser,
  onChange,
};
