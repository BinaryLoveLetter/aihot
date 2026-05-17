import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Header } from "@/components/Header";
import { ErrorToast } from "@/components/ErrorToast";
import { PageTransition } from "@/components/PageTransition";
import { SkeletonPage } from "@/components/Skeleton";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { KeyboardShortcuts } from "@/components/KeyboardShortcuts";
import { useEffect, Suspense, lazy } from "react";
import { useLocation } from "react-router-dom";

// 懒加载页面组件
const Home = lazy(() => import("@/pages/Home").then(mod => ({ default: mod.Home })));
const SearchPage = lazy(() => import("@/pages/Search").then(mod => ({ default: mod.SearchPage })));
const HotspotDetail = lazy(() => import("@/pages/HotspotDetail").then(mod => ({ default: mod.HotspotDetail })));
const SettingsPage = lazy(() => import("@/pages/Settings").then(mod => ({ default: mod.SettingsPage })));
const NotificationsPage = lazy(() => import("@/pages/Notifications").then(mod => ({ default: mod.NotificationsPage })));
const BlogsPage = lazy(() => import("@/pages/Blogs").then(mod => ({ default: mod.BlogsPage })));
const GitHubPage = lazy(() => import("@/pages/GitHub").then(mod => ({ default: mod.GitHubPage })));
const TechNewsPage = lazy(() => import("@/pages/TechNews").then(mod => ({ default: mod.TechNewsPage })));
const Daily = lazy(() => import("@/pages/Daily").then(mod => ({ default: mod.Daily })));
const Featured = lazy(() => import("@/pages/Featured").then(mod => ({ default: mod.Featured })));
const Agent = lazy(() => import("@/pages/Agent").then(mod => ({ default: mod.Agent })));
const About = lazy(() => import("@/pages/About").then(mod => ({ default: mod.About })));
const Changelog = lazy(() => import("@/pages/Changelog").then(mod => ({ default: mod.Changelog })));
const Feedback = lazy(() => import("@/pages/Feedback").then(mod => ({ default: mod.Feedback })));
const Submit = lazy(() => import("@/pages/Submit").then(mod => ({ default: mod.Submit })));

// 滚动到顶部组件
const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname]);
  
  return null;
};

export default function App() {
  return (
    <ErrorBoundary>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
          <Header />
          <ErrorToast />
          <main className="flex-1">
            <PageTransition>
              <Suspense fallback={<SkeletonPage />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/featured" element={<Featured />} />
                  <Route path="/all" element={<Home />} />
                  <Route path="/daily" element={<Daily />} />
                  <Route path="/agent" element={<Agent />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/changelog" element={<Changelog />} />
                  <Route path="/feedback" element={<Feedback />} />
                  <Route path="/submit" element={<Submit />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/hot/:id" element={<HotspotDetail />} />
                  <Route path="/settings" element={<SettingsPage />} />
                  <Route path="/notifications" element={<NotificationsPage />} />
                  <Route path="/blogs" element={<BlogsPage />} />
                  <Route path="/github" element={<GitHubPage />} />
                  <Route path="/technews" element={<TechNewsPage />} />
                </Routes>
              </Suspense>
            </PageTransition>
          </main>
          <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 py-6 mt-8 md:mt-12">
            <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400">
              <p>AI HOT - 实时追踪 AI 圈最新动态</p>
              <p className="mt-1 text-xs text-gray-400 dark:text-gray-500">数据更新时间: {new Date().toLocaleString('zh-CN')}</p>
            </div>
          </footer>
          <ScrollToTopButton />
          <KeyboardShortcuts />
        </div>
      </Router>
    </ErrorBoundary>
  );
}
