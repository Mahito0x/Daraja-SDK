"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Transition,
} from "motion/react";
import * as React from "react";

import { CopyButton } from "@/components/Copy";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/* Context                                                                    */
/* -------------------------------------------------------------------------- */

type TabsContextType = {
  activeValue: string;
};

const TabsContext = React.createContext<TabsContextType | undefined>(undefined);

function useTabs() {
  const context = React.useContext(TabsContext);
  if (context === undefined) {
    throw new Error("useTabs must be used within TabsContext");
  }
  return context;
}

/* -------------------------------------------------------------------------- */
/* Panels                                                                     */
/* -------------------------------------------------------------------------- */

type TabsContentProps = Omit<
  React.ComponentProps<typeof motion.div>,
  "children" | "value"
> & {
  value: string;
  children: React.ReactNode;
};

function TabsContent({ value, children, style, ...props }: TabsContentProps) {
  const { activeValue } = useTabs();
  const isActive = activeValue === value;

  return (
    <motion.div
      role="tabpanel"
      data-slot="tabs-content"
      inert={!isActive}
      style={{ overflow: "hidden", ...style }}
      initial={false}
      animate={{ filter: isActive ? "blur(0px)" : "blur(4px)" }}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

const DEFAULT_SLIDE: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  bounce: 0,
  restDelta: 0.01,
};

type TabsContentsProps = Omit<
  React.ComponentProps<typeof motion.div>,
  "children" | "transition"
> & {
  children: React.ReactNode;
  transition?: Transition;
  /** Stretch to the parent's height instead of auto-sizing to content. Use this when two CodeTabs need to match each other's height (e.g. side by side or in a ComparisonSlider). */
  fillHeight?: boolean;
};

function TabsContents({
  children,
  transition = DEFAULT_SLIDE,
  fillHeight = false,
  className,
  ...props
}: TabsContentsProps) {
  const { activeValue } = useTabs();
  const items = React.Children.toArray(children);
  const activeIndex = Math.max(
    0,
    items.findIndex(
      (child) =>
        React.isValidElement<{ value?: string }>(child) &&
        child.props.value === activeValue,
    ),
  );

  const paneRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const [height, setHeight] = React.useState<number | null>(null);

  // Track the ACTIVE pane's own height, so the box fits each tab's code.
  React.useLayoutEffect(() => {
    if (fillHeight) return;
    const pane = paneRefs.current[activeIndex];
    if (!pane) return;

    const update = () =>
      setHeight(Math.ceil(pane.getBoundingClientRect().height));
    update();

    const observer = new ResizeObserver(update);
    observer.observe(pane);
    return () => observer.disconnect();
  }, [activeIndex, fillHeight, items.length]);

  if (fillHeight) {
    return (
      <div
        data-slot="tabs-contents"
        className={cn("h-full overflow-hidden", className)}
      >
        <motion.div
          className="-mx-2 flex h-full"
          animate={{ x: `${activeIndex * -100}%` }}
          transition={transition}
        >
          {items.map((child, index) => (
            <div
              key={index}
              className="h-full w-full shrink-0 overflow-hidden px-2"
            >
              {child}
            </div>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      data-slot="tabs-contents"
      className={className}
      style={{ overflow: "hidden" }}
      initial={false}
      animate={{ height: height ?? "auto" }}
      transition={transition}
      {...props}
    >
      <motion.div
        // items-start: each pane keeps its OWN height instead of stretching to the tallest one.
        className="-mx-2 flex items-start"
        animate={{ x: `${activeIndex * -100}%` }}
        transition={transition}
      >
        {items.map((child, index) => (
          <div
            key={index}
            ref={(element) => {
              paneRefs.current[index] = element;
            }}
            className="w-full shrink-0 px-2"
          >
            {child}
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/* Code pane                                                                  */
/* -------------------------------------------------------------------------- */

function CodePane({
  html,
  code,
  fillHeight,
}: {
  html?: string;
  code: string;
  fillHeight: boolean;
}) {
  return (
    <div
      className={cn(
        "w-full overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-zinc-800 dark:text-zinc-200",
        // Shiki emits both themes as CSS variables; the page's light/dark class picks one, no re-highlight needed.
        "[&_.shiki_span]:[color:var(--shiki-light)] dark:[&_.shiki_span]:[color:var(--shiki-dark)]",
        "[&_pre]:m-0 [&_pre]:w-max [&_pre]:min-w-full [&_pre]:!bg-transparent [&_code]:!bg-transparent [&_code]:border-none [&_code_.line]:!px-0",
        fillHeight && "h-full overflow-y-auto",
      )}
    >
      {html ? (
        <div dangerouslySetInnerHTML={{ __html: html }} />
      ) : (
        <pre>
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* CodeTabs                                                                   */
/* -------------------------------------------------------------------------- */

type CodeEntry =
  string | { code: string; lang?: string; icon?: React.ReactNode };

type CodeTabsBaseProps = Omit<
  React.ComponentProps<"div">,
  "children" | "defaultValue" | "value" | "onValueChange"
> & {
  codes: Record<string, CodeEntry>;
  icons?: Record<string, React.ReactNode>;
  lang?: string;
  themes?: { light: string; dark: string };
  copyButton?: boolean;
  showFileNames?: boolean;
  fillHeight?: boolean;
  onCopiedChange?: (copied: boolean, content?: string) => void;
};

type UncontrolledCodeTabsProps = CodeTabsBaseProps & {
  defaultValue?: string;
  value?: never;
  onValueChange?: never;
};

type ControlledCodeTabsProps = CodeTabsBaseProps & {
  value: string;
  onValueChange?: (value: string) => void;
  defaultValue?: never;
};

type CodeTabsProps = UncontrolledCodeTabsProps | ControlledCodeTabsProps;

function getEntryCode(entry: CodeEntry) {
  return typeof entry === "string" ? entry : entry.code;
}

function getEntryLang(entry: CodeEntry, fallback: string) {
  return typeof entry === "string" ? fallback : (entry.lang ?? fallback);
}

function getEntryIcon(entry: CodeEntry, fallback?: React.ReactNode) {
  return (typeof entry === "string" ? undefined : entry.icon) ?? fallback;
}

function CodeTabs({
  codes,
  icons,
  lang = "typescript",
  themes = {
    light: "github-light",
    dark: "github-dark",
  },
  className,
  defaultValue,
  value,
  onValueChange,
  copyButton = true,
  showFileNames = true,
  fillHeight = false,
  onCopiedChange,
  ...props
}: CodeTabsProps) {
  const reduced = Boolean(useReducedMotion());
  const uid = React.useId();
  const tabRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const keys = Object.keys(codes);
  const [internal, setInternal] = React.useState(
    value ?? defaultValue ?? keys[0] ?? "",
  );
  const requested = value ?? internal;
  const active = keys.includes(requested) ? requested : (keys[0] ?? "");

  const [highlighted, setHighlighted] = React.useState<Record<
    string,
    string
  > | null>(null);

  // A stable signature, so passing a fresh `codes` object each render doesn't re-run Shiki.
  const signature = JSON.stringify(
    Object.entries(codes).map(([key, entry]) => [
      key,
      getEntryCode(entry),
      getEntryLang(entry, lang),
    ]),
  );

  React.useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const { codeToHtml } = await import("shiki");
        const entries = JSON.parse(signature) as [string, string, string][];
        const results = await Promise.all(
          entries.map(async ([key, code, language]) => {
            const html = await codeToHtml(code, {
              lang: language,
              themes: { light: themes.light, dark: themes.dark },
              defaultColor: false,
            });
            return [key, html] as const;
          }),
        );
        if (!cancelled) setHighlighted(Object.fromEntries(results));
      } catch (error) {
        console.error("Error highlighting codes", error);
        if (!cancelled) setHighlighted({});
      }
    }

    void run();
    return () => {
      cancelled = true;
    };
  }, [signature, themes.light, themes.dark]);

  const select = (next: string) => {
    if (value === undefined) setInternal(next);
    onValueChange?.(next);
    // Keep the chosen tab visible when the tab row scrolls sideways.
    tabRefs.current[keys.indexOf(next)]?.scrollIntoView({
      inline: "nearest",
      block: "nearest",
      behavior: reduced ? "auto" : "smooth",
    });
  };

  const onTabKeyDown = (event: React.KeyboardEvent) => {
    const current = keys.indexOf(active);
    let next = -1;
    if (event.key === "ArrowRight") next = (current + 1) % keys.length;
    else if (event.key === "ArrowLeft")
      next = (current - 1 + keys.length) % keys.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = keys.length - 1;
    if (next < 0) return;
    event.preventDefault();
    select(keys[next]!);
    tabRefs.current[next]?.focus();
  };

  const hasHeader = showFileNames || copyButton;
  const activeEntry = codes[active];

  return (
    <TabsContext.Provider value={{ activeValue: active }}>
      <div
        data-slot="install-tabs"
        className={cn(
          "w-full min-w-0 max-w-full gap-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-black",
          fillHeight && "flex h-full flex-col",
          className,
        )}
        {...props}
      >
        {hasHeader && (
          <div
            data-slot="install-tabs-list"
            className="relative flex h-10 w-full items-stretch border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900"
          >
            {showFileNames && (
              <div
                role="tablist"
                aria-label="Code examples"
                onKeyDown={onTabKeyDown}
                // min-w-0 + flex-1 + overflow-x-auto: long tab names scroll instead of colliding with the copy button.
                className="flex min-w-0 flex-1 items-stretch gap-x-4 overflow-x-auto overflow-y-hidden px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {keys.map((key, index) => {
                  const isActive = key === active;
                  const icon = getEntryIcon(codes[key]!, icons?.[key]);
                  return (
                    <button
                      key={key}
                      ref={(element) => {
                        tabRefs.current[index] = element;
                      }}
                      type="button"
                      role="tab"
                      id={`${uid}-tab-${index}`}
                      aria-selected={isActive}
                      aria-controls={`${uid}-panel-${index}`}
                      tabIndex={isActive ? 0 : -1}
                      data-slot="tabs-trigger"
                      data-state={isActive ? "active" : "inactive"}
                      onClick={() => select(key)}
                      className={cn(
                        "relative flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-zinc-400 sm:text-sm",
                        isActive
                          ? "text-zinc-950 dark:text-white"
                          : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200",
                      )}
                    >
                      {icon && (
                        <span className="[&_svg]:size-3.5 [&_svg]:shrink-0">
                          {icon}
                        </span>
                      )}
                      <span>{key}</span>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.span
                            layoutId={`tab-underline-${uid}`}
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-0.5 rounded-t-full bg-zinc-950 dark:bg-white"
                            transition={
                              reduced
                                ? { duration: 0 }
                                : {
                                    type: "spring",
                                    stiffness: 300,
                                    damping: 30,
                                  }
                            }
                          />
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            )}

            {copyButton && activeEntry !== undefined && (
              <div
                className={cn(
                  "flex shrink-0 items-center pl-2 pr-2",
                  !showFileNames && "ml-auto",
                )}
              >
                <CopyButton
                  content={getEntryCode(activeEntry)}
                  size="xs"
                  variant="ghost"
                  className="bg-transparent hover:bg-black/5 dark:hover:bg-white/10"
                  onCopiedChange={onCopiedChange}
                />
              </div>
            )}
          </div>
        )}

        <TabsContents
          data-slot="install-tabs-contents"
          fillHeight={fillHeight}
          className={fillHeight ? "min-h-0 flex-1" : undefined}
        >
          {keys.map((key, index) => (
            <TabsContent
              data-slot="install-tabs-content"
              key={key}
              id={`${uid}-panel-${index}`}
              aria-labelledby={`${uid}-tab-${index}`}
              className={cn("w-full", fillHeight && "h-full")}
              value={key}
            >
              <CodePane
                html={highlighted?.[key]}
                code={getEntryCode(codes[key]!)}
                fillHeight={fillHeight}
              />
            </TabsContent>
          ))}
        </TabsContents>
      </div>
    </TabsContext.Provider>
  );
}

export { CodeTabs, type CodeTabsProps };
