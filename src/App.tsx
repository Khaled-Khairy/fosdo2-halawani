import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CategoryNavigation } from "./components/CategoryNavigation";
import { CategorySection } from "./components/CategorySection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { getVisibleCategories, menu } from "./data/menu";

type MobileCardLayout = "detailed" | "compact";

export default function App() {
  const { brand, currency, categories, footer } = menu;
  const visibleCategories = useMemo(
    () => getVisibleCategories(categories),
    [categories],
  );

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    visibleCategories[0]?.id ?? "",
  );
  const [mobileLayout, setMobileLayout] =
    useState<MobileCardLayout>("detailed");
  const navWrapperRef = useRef<HTMLDivElement | null>(null);
  const isManualScrollRef = useRef(false);
  const manualIdleTimerRef = useRef<number | null>(null);
  const manualMaxTimerRef = useRef<number | null>(null);

  const activeCategoryId = visibleCategories.some(
    (category) => category.id === selectedCategoryId,
  )
    ? selectedCategoryId
    : (visibleCategories[0]?.id ?? "");

  const updateActiveFromScroll = useCallback(() => {
    if (visibleCategories.length === 0) {
      return;
    }

    const navHeight =
      navWrapperRef.current?.getBoundingClientRect().height ?? 64;
    const triggerY = navHeight + 40;

    const atPageBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 16;

    if (atPageBottom) {
      const lastCategory = visibleCategories[visibleCategories.length - 1];
      if (lastCategory) {
        setSelectedCategoryId(lastCategory.id);
      }
      return;
    }

    let currentId = visibleCategories[0].id;
    for (const category of visibleCategories) {
      const el = document.getElementById(category.id);
      if (el && el.getBoundingClientRect().top <= triggerY) {
        currentId = category.id;
      }
    }
    setSelectedCategoryId(currentId);
  }, [visibleCategories]);

  useEffect(() => {
    if (visibleCategories.length === 0) {
      return;
    }

    let rafId = 0;

    const clearManualLock = (syncNow: boolean) => {
      if (manualIdleTimerRef.current !== null) {
        window.clearTimeout(manualIdleTimerRef.current);
        manualIdleTimerRef.current = null;
      }
      if (manualMaxTimerRef.current !== null) {
        window.clearTimeout(manualMaxTimerRef.current);
        manualMaxTimerRef.current = null;
      }
      if (isManualScrollRef.current) {
        isManualScrollRef.current = false;
        if (syncNow) {
          updateActiveFromScroll();
        }
      }
    };

    const handleScroll = () => {
      if (isManualScrollRef.current) {
        if (manualIdleTimerRef.current !== null) {
          window.clearTimeout(manualIdleTimerRef.current);
        }
        manualIdleTimerRef.current = window.setTimeout(() => {
          clearManualLock(true);
        }, 120);
        return;
      }

      if (rafId === 0) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateActiveFromScroll();
        });
      }
    };

    const handleUserInput = () => clearManualLock(true);
    const handleScrollEnd = () => clearManualLock(true);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", handleScrollEnd, { passive: true });
    window.addEventListener("touchstart", handleUserInput, { passive: true });
    window.addEventListener("wheel", handleUserInput, { passive: true });
    window.addEventListener("pointerdown", handleUserInput, { passive: true });
    window.addEventListener("keydown", handleUserInput, { passive: true });

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      clearManualLock(false);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("touchstart", handleUserInput);
      window.removeEventListener("wheel", handleUserInput);
      window.removeEventListener("pointerdown", handleUserInput);
      window.removeEventListener("keydown", handleUserInput);
    };
  }, [visibleCategories, updateActiveFromScroll]);

  const handleSelectCategory = useCallback((categoryId: string) => {
    setSelectedCategoryId(categoryId);

    const section = document.getElementById(categoryId);
    if (!section) {
      return;
    }

    const navHeight =
      navWrapperRef.current?.getBoundingClientRect().height ?? 64;
    const maxScrollTop = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
    const targetTop = Math.min(
      maxScrollTop,
      Math.max(
        0,
        section.getBoundingClientRect().top + window.scrollY - navHeight - 16,
      ),
    );

    if (Math.abs(targetTop - window.scrollY) <= 2) {
      isManualScrollRef.current = false;
      return;
    }

    isManualScrollRef.current = true;
    if (manualIdleTimerRef.current !== null) {
      window.clearTimeout(manualIdleTimerRef.current);
    }
    if (manualMaxTimerRef.current !== null) {
      window.clearTimeout(manualMaxTimerRef.current);
    }
    manualMaxTimerRef.current = window.setTimeout(() => {
      isManualScrollRef.current = false;
      manualMaxTimerRef.current = null;
    }, 1500);

    window.scrollTo({ top: targetTop, behavior: "smooth" });
  }, []);

  const handleSelectDetailed = useCallback(() => {
    setMobileLayout("detailed");
  }, []);

  const handleSelectCompact = useCallback(() => {
    setMobileLayout("compact");
  }, []);

  const isCompact = mobileLayout === "compact";

  return (
    <>
      <Header brand={brand} />

      <CategoryNavigation
        ref={navWrapperRef}
        categories={visibleCategories}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      <main
        className={
          isCompact
            ? "menu-container menu-main menu-main--compact"
            : "menu-container menu-main"
        }
      >
        {visibleCategories.length > 0 ? (
          <>
            <div
              className="mobile-layout-bar"
              role="group"
              aria-label="طريقة عرض الأصناف"
            >
              <button
                type="button"
                className={
                  !isCompact
                    ? "layout-toggle-btn layout-toggle-btn--active"
                    : "layout-toggle-btn"
                }
                aria-pressed={!isCompact}
                onClick={handleSelectDetailed}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="7" rx="2" />
                  <rect x="3" y="13" width="18" height="7" rx="2" />
                </svg>
                <span>عرض مفصل</span>
              </button>

              <button
                type="button"
                className={
                  isCompact
                    ? "layout-toggle-btn layout-toggle-btn--active"
                    : "layout-toggle-btn"
                }
                aria-pressed={isCompact}
                onClick={handleSelectCompact}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
                <span>عرض مختصر</span>
              </button>
            </div>

            {visibleCategories.map((category) => (
              <CategorySection
                key={category.id}
                category={category}
                currency={currency}
                fallbackImage={brand.fallbackImage}
              />
            ))}
          </>
        ) : (
          <div className="empty-state">
            <p>{brand.tagline}</p>
          </div>
        )}
      </main>

      <Footer brand={brand} footer={footer} />
    </>
  );
}
