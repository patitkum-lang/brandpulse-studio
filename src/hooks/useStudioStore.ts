"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { User } from "firebase/auth";
import {
  deletePostDoc,
  saveBrandDoc,
  savePostDoc,
  savePostsBatch,
  seedInitialUserWorkspace,
  subscribeUserBrands,
  subscribeUserPosts,
} from "@/lib/firestoreRepo";
import { SEED_BRANDS, SEED_POSTS } from "@/lib/seedData";
import {
  ActiveView,
  Brand,
  PlatformCopy,
  PlatformKey,
  Post,
  PostStatus,
} from "@/lib/types";

const BRANDS_KEY = "brandpulse_brands_v1";
const POSTS_KEY = "brandpulse_posts_v1";

export function useStudioStore(user: User | null) {
  const [brands, setBrands] = useState<Brand[]>(SEED_BRANDS);
  const [posts, setPosts] = useState<Post[]>(SEED_POSTS);
  const [activeBrandId, setActiveBrandId] = useState<string>(SEED_BRANDS[0].id);
  const [activeView, setActiveView] = useState<ActiveView>("studio");
  const [selectedPostId, setSelectedPostId] = useState<string>(SEED_POSTS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [syncError, setSyncError] = useState<string>("");
  const [hydrated, setHydrated] = useState(false);
  const seededUidRef = useRef<string | null>(null);

  // Sync mode: Firestore Real-time when signed in, LocalStorage when guest
  useEffect(() => {
    setSyncError("");
    if (user) {
      const unsubBrands = subscribeUserBrands(
        user.uid,
        (cloudBrands) => {
          if (cloudBrands.length === 0 && seededUidRef.current !== user.uid) {
            seededUidRef.current = user.uid;
            void seedInitialUserWorkspace(user.uid).catch((e) =>
              setSyncError(e instanceof Error ? e.message : "Sync failed")
            );
            return;
          }
          setBrands(cloudBrands);
          setActiveBrandId((prev) =>
            cloudBrands.some((b) => b.id === prev)
              ? prev
              : cloudBrands[0]?.id ?? ""
          );
        },
        (err) => setSyncError(err.message)
      );

      const unsubPosts = subscribeUserPosts(
        user.uid,
        (cloudPosts) => {
          setPosts(cloudPosts);
          setSelectedPostId((prev) =>
            cloudPosts.some((p) => p.id === prev)
              ? prev
              : cloudPosts[0]?.id ?? ""
          );
        },
        (err) => setSyncError(err.message)
      );

      return () => {
        unsubBrands();
        unsubPosts();
      };
    }

    // Guest LocalStorage mode
    try {
      const savedBrands = localStorage.getItem(BRANDS_KEY);
      const savedPosts = localStorage.getItem(POSTS_KEY);
      if (savedBrands) {
        const parsed = JSON.parse(savedBrands) as Brand[];
        if (parsed.length > 0) {
          setBrands(parsed);
          setActiveBrandId(parsed[0].id);
        }
      } else {
        setBrands(SEED_BRANDS);
        setActiveBrandId(SEED_BRANDS[0].id);
      }
      if (savedPosts) {
        const parsedPosts = JSON.parse(savedPosts) as Post[];
        if (parsedPosts.length > 0) {
          setPosts(parsedPosts);
          setSelectedPostId(parsedPosts[0].id);
        }
      } else {
        setPosts(SEED_POSTS);
        setSelectedPostId(SEED_POSTS[0].id);
      }
    } catch {
      // Fallback to seed data
    } finally {
      setHydrated(true);
    }
  }, [user]);

  useEffect(() => {
    if (!hydrated || user) return;
    try {
      localStorage.setItem(BRANDS_KEY, JSON.stringify(brands));
      localStorage.setItem(POSTS_KEY, JSON.stringify(posts));
    } catch {
      // Ignore storage quota errors
    }
  }, [brands, posts, hydrated, user]);

  const activeBrand = useMemo(
    () => brands.find((b) => b.id === activeBrandId) ?? brands[0] ?? SEED_BRANDS[0],
    [brands, activeBrandId]
  );

  const brandPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts
      .filter((p) => p.brandId === activeBrand?.id)
      .filter((p) =>
        q
          ? p.title.toLowerCase().includes(q) ||
            p.campaignName.toLowerCase().includes(q) ||
            p.angle.toLowerCase().includes(q)
          : true
      );
  }, [posts, activeBrand, searchQuery]);

  const selectBrand = (brandId: string) => {
    setActiveBrandId(brandId);
    const firstPost = posts.find((p) => p.brandId === brandId);
    setSelectedPostId(firstPost?.id ?? "");
  };

  const addBrand = (
    input: Omit<Brand, "id" | "userId" | "createdAt" | "updatedAt">
  ) => {
    const now = new Date().toISOString();
    const newBrand: Brand = {
      ...input,
      id: `brand-${Date.now()}`,
      userId: user?.uid ?? "demo-user",
      createdAt: now,
      updatedAt: now,
    };
    setBrands((prev) => [...prev, newBrand]);
    setActiveBrandId(newBrand.id);
    setSelectedPostId("");
    if (user) void saveBrandDoc(newBrand);
    return newBrand;
  };

  const updateBrand = (brandId: string, patch: Partial<Brand>) => {
    const target = brands.find((b) => b.id === brandId);
    if (!target) return;
    const updated: Brand = {
      ...target,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    setBrands((prev) => prev.map((b) => (b.id === brandId ? updated : b)));
    if (user) void saveBrandDoc(updated);
  };

  const addPosts = (newPosts: Post[]) => {
    const scoped = newPosts.map((p) => ({
      ...p,
      userId: user?.uid ?? "demo-user",
    }));
    setPosts((prev) => [...scoped, ...prev]);
    if (scoped[0]) setSelectedPostId(scoped[0].id);
    if (user) void savePostsBatch(scoped);
  };

  const updatePost = (postId: string, patch: Partial<Post>) => {
    const target = posts.find((p) => p.id === postId);
    if (!target) return;
    const updated: Post = {
      ...target,
      ...patch,
      updatedAt: new Date().toISOString(),
    };
    setPosts((prev) => prev.map((p) => (p.id === postId ? updated : p)));
    if (user) void savePostDoc(updated);
  };

  const updatePostStatus = (postId: string, status: PostStatus) => {
    updatePost(postId, { status });
  };

  const updatePostCopy = (
    postId: string,
    platform: PlatformKey,
    copy: PlatformCopy
  ) => {
    const target = posts.find((p) => p.id === postId);
    if (!target) return;
    updatePost(postId, {
      copies: { ...target.copies, [platform]: copy },
      status: target.status === "idea" ? "draft" : target.status,
    });
  };

  const deletePost = (postId: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== postId));
    if (selectedPostId === postId) {
      const remaining = brandPosts.filter((p) => p.id !== postId);
      setSelectedPostId(remaining[0]?.id ?? "");
    }
    if (user) void deletePostDoc(postId);
  };

  return {
    brands,
    posts,
    activeBrand,
    brandPosts,
    activeView,
    selectedPostId,
    searchQuery,
    syncError,
    setActiveView,
    setSelectedPostId,
    setSearchQuery,
    selectBrand,
    addBrand,
    updateBrand,
    addPosts,
    updatePost,
    updatePostStatus,
    updatePostCopy,
    deletePost,
  };
}
