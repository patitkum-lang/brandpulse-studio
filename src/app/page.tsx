"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { TopBar } from "@/components/layout/TopBar";
import { OverviewView } from "@/components/overview/OverviewView";
import { BrandDnaView } from "@/components/brand/BrandDnaView";
import { BrandModal } from "@/components/brand/BrandModal";
import { PlannerView } from "@/components/planner/PlannerView";
import { ContentStudioView } from "@/components/studio/ContentStudioView";
import { CalendarView } from "@/components/calendar/CalendarView";
import { useAuth } from "@/hooks/useAuth";
import { useStudioStore } from "@/hooks/useStudioStore";

export default function HomePage() {
  const auth = useAuth();
  const store = useStudioStore(auth.user);
  const [brandModalOpen, setBrandModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-[var(--md-sys-color-surface-container)]">
      <Sidebar
        brands={store.brands}
        activeBrand={store.activeBrand}
        activeView={store.activeView}
        user={auth.user}
        authLoading={auth.loading}
        isFirebaseConfigured={auth.isFirebaseConfigured}
        authError={auth.error || store.syncError}
        onSignIn={auth.signInWithGoogle}
        onSignOut={auth.logout}
        onSelectBrand={store.selectBrand}
        onSelectView={store.setActiveView}
        onOpenNewBrand={() => setBrandModalOpen(true)}
        onNewCampaign={() => store.setActiveView("planner")}
      />

      <div className="flex-1 min-w-0 flex flex-col bg-[var(--md-sys-color-surface)] md:my-2.5 md:mr-2.5 md:rounded-[28px] overflow-hidden border border-[var(--md-sys-color-outline-variant)]/60 shadow-2xs">
        <TopBar
          activeView={store.activeView}
          activeBrand={store.activeBrand}
          searchQuery={store.searchQuery}
          onSearchChange={store.setSearchQuery}
        />

        <main className="flex-1 overflow-y-auto p-6 md:p-7">
          {store.activeView === "overview" && (
            <OverviewView
              brands={store.brands}
              activeBrand={store.activeBrand}
              brandPosts={store.brandPosts}
              onNavigate={store.setActiveView}
              onSelectPost={store.setSelectedPostId}
            />
          )}

          {store.activeView === "brand" && (
            <BrandDnaView
              brand={store.activeBrand}
              onUpdateBrand={store.updateBrand}
              onOpenNewBrand={() => setBrandModalOpen(true)}
            />
          )}

          {store.activeView === "planner" && (
            <PlannerView
              brand={store.activeBrand}
              posts={store.brandPosts}
              onAddPosts={store.addPosts}
              onDeletePost={store.deletePost}
              onOpenInStudio={(postId) => {
                store.setSelectedPostId(postId);
                store.setActiveView("studio");
              }}
            />
          )}

          {store.activeView === "studio" && (
            <ContentStudioView
              brand={store.activeBrand}
              posts={store.brandPosts}
              selectedPostId={store.selectedPostId}
              onSelectPost={store.setSelectedPostId}
              onUpdatePostStatus={store.updatePostStatus}
              onUpdatePostCopy={store.updatePostCopy}
              onUpdatePost={store.updatePost}
              onGoToPlanner={() => store.setActiveView("planner")}
            />
          )}

          {store.activeView === "calendar" && (
            <CalendarView
              posts={store.brandPosts}
              onUpdateStatus={store.updatePostStatus}
              onOpenInStudio={(postId) => {
                store.setSelectedPostId(postId);
                store.setActiveView("studio");
              }}
            />
          )}
        </main>
      </div>

      <BrandModal
        open={brandModalOpen}
        onClose={() => setBrandModalOpen(false)}
        onCreate={(input) => {
          store.addBrand(input);
          store.setActiveView("brand");
        }}
      />
    </div>
  );
}
