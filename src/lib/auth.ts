import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';

export const adminEmails = ["cabelleirareal@gmail.com", "admin@clubedoarremate.com.br", "diretoria@clubedoarremate.com.br"];

export async function registerUser(email: string, pass: string, name: string) {
  const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
  const user = userCredential.user;

  await updateProfile(user, { displayName: name });

  // Determine role based on email
  const role = adminEmails.includes(email.toLowerCase()) ? 'ADMIN' : 'FREE';

  // Create profile in Firestore
  await setDoc(doc(db, 'users', user.uid), {
    uid: user.uid,
    email: user.email,
    displayName: name,
    role: role,
    dossierViewsCount: 0,
    onboardingCompleted: false,
    createdAt: serverTimestamp()
  });

  return user;
}
