"use client";

import { useEffect, useState } from "react";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from "firebase/auth";
import { auth, googleProvider, isFirebaseConfigured } from "@/lib/firebase";
import { upsertUserProfile } from "@/lib/firestoreRepo";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(isFirebaseConfigured);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setLoading(false);
      if (nextUser) {
        try {
          await upsertUserProfile(nextUser);
        } catch {
          // Profile sync error is non-blocking; Firestore rules may not be published yet
        }
      }
    });
    return () => unsub();
  }, []);

  const signInWithGoogle = async () => {
    if (!auth || !googleProvider) {
      setError("ยังไม่ได้ตั้งค่า Firebase Config ใน .env.local");
      return;
    }
    setError("");
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "ไม่สามารถล็อกอินได้";
      setError(msg);
    }
  };

  const logout = async () => {
    if (!auth) return;
    setError("");
    await signOut(auth);
  };

  return {
    user,
    loading,
    error,
    isFirebaseConfigured,
    signInWithGoogle,
    logout,
  };
}
