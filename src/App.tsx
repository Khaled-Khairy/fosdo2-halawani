import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { CategoryNavigation } from "./components/CategoryNavigation";
import { CategorySection } from "./components/CategorySection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { getVisibleCategories, menu } from "./data/menu";

export default function App() {
  const { brand, currency, categories, footer } = menu;
  const visibleCategories = useMemo(
    () => getVisibleCategories(categories),
    [categories],
  );

  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    visibleCategories[0]?.id ?? "",
  );
  const manualScrollUntilRef = useRef<number>(0);

  const activeCategoryId = visibleCategories.some(
    (category) => category.id === selectedCategoryId,
  )
    ? selectedCategoryId
    : (visibleCategories[0]?.id ?? "");

  useEffect(() => {
    if (visibleCategories.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualScrollUntilRef.current) {
          return;
        }
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (visibleEntry?.target.id) {
          setSelectedCategoryId(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-15% 0px -65% 0px",
        threshold: 0,
      },
    );

    for (const category of visibleCategories) {
      const element = document.getElementById(category.id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => observer.disconnect();
  }, [visibleCategories]);

  const handleSelectCategory = useCallback((categoryId: string) => {
    setSelectedCategoryId(categoryId);
    manualScrollUntilRef.current = Date.now() + 700;
    const section = document.getElementById(categoryId);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <>
      <Header brand={brand} />

      <CategoryNavigation
        categories={visibleCategories}
        activeCategoryId={activeCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      <main className="menu-container menu-main">
        {visibleCategories.length > 0 ? (
          visibleCategories.map((category) => (
            <CategorySection
              key={category.id}
              category={category}
              currency={currency}
              fallbackImage={brand.fallbackImage}
            />
          ))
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
