import { forwardRef, memo, useEffect, useRef } from "react";
import type { Category } from "../types/menu";

interface CategoryNavigationProps {
  categories: readonly Category[];
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export const CategoryNavigation = memo(
  forwardRef<HTMLDivElement, CategoryNavigationProps>(
    function CategoryNavigation(
      { categories, activeCategoryId, onSelectCategory },
      ref,
    ) {
      const navRef = useRef<HTMLElement | null>(null);
      const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
      const hasMountedRef = useRef(false);

      useEffect(() => {
        if (!hasMountedRef.current) {
          hasMountedRef.current = true;
          return;
        }

        const nav = navRef.current;
        const activeButton = buttonRefs.current[activeCategoryId];
        if (!nav || !activeButton) {
          return;
        }

        const navRect = nav.getBoundingClientRect();
        const btnRect = activeButton.getBoundingClientRect();
        const isClippedLeft = btnRect.left < navRect.left + 8;
        const isClippedRight = btnRect.right > navRect.right - 8;

        if (isClippedLeft || isClippedRight) {
          const delta =
            btnRect.left - navRect.left - (navRect.width - btnRect.width) / 2;
          nav.scrollBy({ left: delta, behavior: "smooth" });
        }
      }, [activeCategoryId]);

      if (categories.length === 0) {
        return null;
      }

      return (
        <div ref={ref} className="category-nav-wrapper">
          <div className="menu-container category-nav-inner">
            <nav
              ref={navRef}
              className="category-nav-list"
              aria-label="أقسام المنيو"
            >
              {categories.map((category) => {
                const isActive = category.id === activeCategoryId;
                return (
                  <button
                    key={category.id}
                    ref={(el) => {
                      buttonRefs.current[category.id] = el;
                    }}
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    className={
                      isActive
                        ? "category-pill category-pill--active"
                        : "category-pill"
                    }
                    onClick={() => onSelectCategory(category.id)}
                  >
                    {category.name}
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      );
    },
  ),
);
