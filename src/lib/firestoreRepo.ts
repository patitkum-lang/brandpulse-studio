import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  where,
  writeBatch,
} from "firebase/firestore";
import { User } from "firebase/auth";
import { db } from "./firebase";
import { SEED_BRANDS, SEED_POSTS } from "./seedData";
import { Brand, Post } from "./types";

export async function upsertUserProfile(user: User): Promise<void> {
  if (!db) return;
  await setDoc(
    doc(db, "users", user.uid),
    {
      uid: user.uid,
      email: user.email ?? "",
      displayName: user.displayName ?? "Creator",
      photoURL: user.photoURL ?? null,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export function subscribeUserBrands(
  userId: string,
  onData: (brands: Brand[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, "brands"), where("userId", "==", userId));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as Brand)
        .sort((a, b) => a.createdAt.localeCompare(b.createdAt));
      onData(list);
    },
    (err) => onError?.(err)
  );
}

export function subscribeUserPosts(
  userId: string,
  onData: (posts: Post[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  if (!db) return () => {};
  const q = query(collection(db, "posts"), where("userId", "==", userId));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs
        .map((d) => d.data() as Post)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
      onData(list);
    },
    (err) => onError?.(err)
  );
}

export async function saveBrandDoc(brand: Brand): Promise<void> {
  if (!db) return;
  await setDoc(doc(db, "brands", brand.id), brand, { merge: true });
}

export async function savePostDoc(post: Post): Promise<void> {
  if (!db) return;
  await setDoc(doc(db, "posts", post.id), post, { merge: true });
}

export async function savePostsBatch(posts: Post[]): Promise<void> {
  if (!db || posts.length === 0) return;
  const firestore = db;
  const batch = writeBatch(firestore);
  posts.forEach((post) => {
    batch.set(doc(firestore, "posts", post.id), post, { merge: true });
  });
  await batch.commit();
}

export async function deletePostDoc(postId: string): Promise<void> {
  if (!db) return;
  await deleteDoc(doc(db, "posts", postId));
}

export async function seedInitialUserWorkspace(userId: string): Promise<void> {
  if (!db) return;
  const firestore = db;
  const batch = writeBatch(firestore);
  const now = new Date().toISOString();
  const idMap = new Map<string, string>();

  SEED_BRANDS.forEach((b) => {
    const newId = `${b.id}-${userId.slice(0, 6)}`;
    idMap.set(b.id, newId);
    batch.set(doc(firestore, "brands", newId), {
      ...b,
      id: newId,
      userId,
      createdAt: now,
      updatedAt: now,
    });
  });

  SEED_POSTS.forEach((p) => {
    const newPostId = `${p.id}-${userId.slice(0, 6)}`;
    const mappedBrandId = idMap.get(p.brandId) ?? p.brandId;
    batch.set(doc(firestore, "posts", newPostId), {
      ...p,
      id: newPostId,
      brandId: mappedBrandId,
      userId,
      createdAt: now,
      updatedAt: now,
    });
  });

  await batch.commit();
}
