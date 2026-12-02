"use client";

import { useRouter } from "next/navigation";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { DatasetCard } from "@/components/data/dataset-card";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { NoResultsState } from "@/components/ui/states";
import { getCategory } from "@/config/categories";
import { demoDatasets } from "@/data/demo/datasets";
import { searchDemoDatasets } from "@/lib/search";
import type { DemoDataset } from "@/types";
import { cn } from "@/lib/cn";

type DatasetSearchProps = {
  variant?: "hero" | "page";
  initialQuery?: string;
  category?: string;
};

function buildUrl(query: string, category?: string): string {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query.trim().slice(0, 200));
  if (category) params.set("category", category);
  const suffix = params.toString();
  return suffix ? `/explore?${suffix}` : "/explore";
}

/**
 * Front-end search over the demonstration catalogue. It never contacts an API and
 * makes the demonstration scope visible in both variants.
 */
export function DatasetSearch({
  variant = "hero",
  initialQuery = "",
  category,
}: DatasetSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  const inputId = useId();

  const results = useMemo(
    () =>
      searchDemoDatasets(query, {
        category,
        limit: variant === "hero" ? 5 : undefined,
      }),
    [query, category, variant],
  );

  const activeCategory = category ? getCategory(category) : undefined;
  const showList = variant === "hero" && open && query.trim().length > 0;

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [open]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setOpen(false);
    if (variant === "hero") {
      router.push(buildUrl(query, category));
    } else {
      router.replace(buildUrl(query, category), { scroll: false });
    }
  }

  function choose(dataset: DemoDataset) {
    setQuery(dataset.title);
    setOpen(false);
    setActiveIndex(-1);
    router.push(buildUrl(dataset.title, category));
  }

  function clear() {
    setQuery("");
    setActiveIndex(-1);
    setOpen(false);
    inputRef.current?.focus();
    if (variant === "page") {
      router.replace(buildUrl("", category), { scroll: false });
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (variant !== "hero" || results.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) => (index + 1) % results.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) =>
        index <= 0 ? results.length - 1 : index - 1,
      );
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      const dataset = results[activeIndex];
      if (dataset) choose(dataset);
    }
  }

  const isHero = variant === "hero";

  return (
    <div ref={rootRef} className={cn("w-full", isHero ? "max-w-xl" : "")}>
      <form role="search" onSubmit={submit} className="w-full">
        <label htmlFor={inputId} className="sr-only">
          Search demonstration datasets
        </label>
        <div
          className={cn(
            "flex items-center gap-2 rounded-xl border bg-white shadow-sm transition-colors focus-within:border-blue-500",
            isHero ? "border-white/20 p-2 pl-4" : "border-border-strong p-2 pl-4",
          )}
        >
          <Icon name="search" className="h-5 w-5 text-muted-500" />
          <input
            ref={inputRef}
            id={inputId}
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value.slice(0, 200));
              setOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={
              isHero
                ? "Search datasets, states, or categories"
                : "Search the demonstration catalogue"
            }
            maxLength={200}
            autoComplete="off"
            role="combobox"
            aria-expanded={showList}
            aria-controls={showList ? listId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={
              showList && activeIndex >= 0
                ? `${listId}-option-${activeIndex}`
                : undefined
            }
            aria-describedby={`${inputId}-hint`}
            className="min-h-11 w-full min-w-0 bg-transparent text-sm text-ink-900 outline-none placeholder:text-muted-500 sm:text-base [&::-webkit-search-cancel-button]:appearance-none"
          />
          {query ? (
            <button
              type="button"
              onClick={clear}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-600 hover:bg-bg-50 hover:text-ink-900"
              aria-label="Clear search"
            >
              <Icon name="close" className="h-4 w-4" />
            </button>
          ) : null}
          <Button type="submit" size="sm" className="shrink-0 px-4">
            Search
          </Button>
        </div>
        <p
          id={`${inputId}-hint`}
          className={cn(
            "mt-2 flex items-center gap-1.5 text-xs",
            isHero ? "text-blue-100" : "text-muted-500",
          )}
        >
          <Icon name="info" className="h-3.5 w-3.5" />
          Demo search over {demoDatasets.length} illustrative records. Not
          connected to OGD.
        </p>
      </form>

      {showList ? (
        <div className="relative">
          <ul
            id={listId}
            role="listbox"
            aria-label="Demonstration search results"
            className="absolute z-20 mt-2 max-h-96 w-full overflow-auto rounded-xl border border-border bg-white p-2 shadow-lg"
          >
            {results.length === 0 ? (
              <li className="px-3 py-4 text-sm text-muted-600">
                No demonstration record matches “{query.trim()}”.
              </li>
            ) : (
              results.map((dataset, index) => {
                const datasetCategory = getCategory(dataset.category);
                return (
                  <li
                    key={dataset.id}
                    id={`${listId}-option-${index}`}
                    role="option"
                    aria-selected={index === activeIndex}
                    tabIndex={-1}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => choose(dataset)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={cn(
                      "flex cursor-pointer items-start gap-3 rounded-lg px-3 py-2.5 text-left",
                      index === activeIndex ? "bg-blue-50" : "hover:bg-bg-50",
                    )}
                  >
                    <Icon
                      name="database"
                      className="mt-0.5 h-4 w-4 text-blue-600"
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium text-ink-900">
                        {dataset.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted-600">
                        {datasetCategory?.shortName ?? dataset.category} ·{" "}
                        {dataset.granularity} · Demo record
                      </span>
                    </span>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}

      {!isHero ? (
        <div className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-600" role="status" aria-live="polite">
              {results.length} demonstration{" "}
              {results.length === 1 ? "record" : "records"}
              {query.trim() ? ` matching “${query.trim()}”` : ""}
              {activeCategory ? ` in ${activeCategory.name}` : ""}.
            </p>
            {activeCategory ? (
              <p className="text-xs text-muted-500">
                Filtered by category. Demo records only.
              </p>
            ) : null}
          </div>

          {results.length === 0 ? (
            <NoResultsState query={query.trim() || undefined} />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((dataset) => (
                <li key={dataset.id}>
                  <DatasetCard dataset={dataset} />
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
