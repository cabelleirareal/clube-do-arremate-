import { 
  collection, 
  addDoc, 
  updateDoc, 
  doc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  orderBy, 
  limit,
  serverTimestamp,
  increment
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { Property, Dossier, UserProfile } from '../types';

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId: string | undefined;
    email: string | null | undefined;
    emailVerified: boolean | undefined;
    isAnonymous: boolean | undefined;
    tenantId: string | null | undefined;
    providerInfo: {
      providerId: string;
      displayName: string | null;
      email: string | null;
      photoUrl: string | null;
    }[];
  }
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData.map(provider => ({
        providerId: provider.providerId,
        displayName: provider.displayName,
        email: provider.email,
        photoUrl: provider.photoURL
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Opportunities
export async function getOpportunities() {
  const path = 'properties';
  try {
    const q = query(collection(db, path), orderBy('auctionEndDate', 'asc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Property));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return [];
  }
}

export async function getProperty(id: string) {
  const path = `properties/${id}`;
  try {
    const docSnap = await getDoc(doc(db, 'properties', id));
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() } as Property;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return null;
  }
}

// Dossiers
export async function getDossier(propertyId: string) {
  const path = 'dossiers';
  try {
    const q = query(collection(db, path), where('propertyId', '==', propertyId), limit(1));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return { id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Dossier;
    }
    return null;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
    return null;
  }
}

// User Profile & Limits
export async function consumeDossier(userId: string, propertyId: string, isFree: boolean) {
  const userPath = `users/${userId}`;
  const viewPath = 'dossier_views';
  
  try {
    const userRef = doc(db, 'users', userId);
    const viewRef = collection(db, viewPath);
    
    // Record the view
    await addDoc(viewRef, {
      userId,
      propertyId,
      consumedAsFree: isFree,
      viewedAt: serverTimestamp()
    });

    // Update user count
    await updateDoc(userRef, {
      dossierViewsCount: increment(1)
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${userPath} / ${viewPath}`);
  }
}

export async function checkAccess(userId: string, propertyId: string) {
  const viewPath = 'dossier_views';
  const userPath = `users/${userId}`;
  
  try {
    // Check if already viewed
    const q = query(
      collection(db, viewPath), 
      where('userId', '==', userId), 
      where('propertyId', '==', propertyId)
    );
    const snapshot = await getDocs(q);
    if (!snapshot.empty) return true;

    // Check user plan and limits
    const userSnap = await getDoc(doc(db, 'users', userId));
    if (!userSnap.exists()) return false;
    
    const profile = userSnap.data() as UserProfile;
    if (profile.role === 'ADMIN' || profile.role === 'ADVISORY') return true;
    if (profile.role === 'FREE' && profile.dossierViewsCount < 1) return true;
    if (profile.role === 'PRO' && profile.dossierViewsCount < 30) return true;

    return false;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${viewPath} / ${userPath}`);
    return false;
  }
}

// Audit Logs
export async function createAuditLog(log: Omit<AuditLog, 'id' | 'timestamp'>) {
  const path = 'audit_logs';
  try {
    await addDoc(collection(db, path), {
      ...log,
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error('Failed to create audit log:', error);
  }
}

// Automation Helpers
export async function checkDuplicateProperty(sourceUrl: string) {
  const path = 'properties';
  try {
    const q = query(collection(db, path), where('sourceUrl', '==', sourceUrl), limit(1));
    const snapshot = await getDocs(q);
    return !snapshot.empty;
  } catch (error) {
    return false;
  }
}
