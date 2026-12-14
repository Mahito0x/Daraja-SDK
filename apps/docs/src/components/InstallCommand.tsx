"use client";

import posthog from "posthog-js";
import { useState } from "react";

import { cn } from "@/lib/utils";
import { CopyButton } from "./Copy";
import { Bun, NPM, Pnpm, Yarn } from "./Icons";

const isPostHogConfigured = Boolean(
  process.env.NODE_ENV !== "development" &&
  process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN &&
  process.env.NEXT_PUBLIC_POSTHOG_HOST,
);

const PM_LIST = [
  { id: "pnpm", label: "pnpm", icon: Pnpm },
  { id: "npm", label: "npm", icon: NPM },
  { id: "yarn", label: "yarn", icon: Yarn },
  { id: "bun", label: "bun", icon: Bun },
] as const;

type PmId = (typeof PM_LIST)[number]["id"];

type InstallCommandProps =
  | { packageName: string; registryUrl?: never; className?: string }
  | { registryUrl: string; packageName?: never; className?: string };

function buildCommand(pm: PmId, props: InstallCommandProps): string {
  if ("registryUrl" in props && props.registryUrl) {
    const url = props.registryUrl;
    switch (pm) {
      case "npm":
        return `npx shadcn@latest add ${url}`;
      case "yarn":
        return `yarn dlx shadcn@latest add ${url}`;
      case "bun":
        return `bunx --bun shadcn@latest add ${url}`;
      default:
        return `pnpm dlx shadcn@latest add ${url}`;
    }
  }

  const pkg = (props as { packageName: string }).packageName;
  switch (pm) {
    case "npm":
      return `npm i ${pkg}`;
    case "yarn":
      return `yarn add ${pkg}`;
    case "bun":
      return `bun add ${pkg}`;
    default:
      return `pnpm add ${pkg}`;
  }
}

export function InstallCommand(props: InstallCommandProps) {
  const [pm, setPm] = useState<PmId>("pnpm");
  const command = buildCommand(pm, props);

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-border bg-card/80 text-left shadow-sm backdrop-blur-xl",
        props.className,
      )}
    >
      <div
        role="tablist"
        aria-label="Package manager"
        className="grid grid-cols-4 gap-1 p-1.5"
      >
        {PM_LIST.map((item) => {
          const Icon = item.icon;
          const isActive = pm === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setPm(item.id);
                if (isPostHogConfigured) {
                  posthog.capture("package_manager_selected", {
                    package_manager: item.id,
                  });
                }
              }}
              className={cn(
                "flex h-9 min-w-0 items-center justify-center gap-1.5 rounded-lg px-1 text-xs font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isActive
                  ? "bg-muted text-foreground shadow-xs"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
              )}
            >
              <Icon className="size-3.5 shrink-0" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="h-px bg-border" />

      <div className="flex h-12 items-center gap-2.5 bg-muted/40 pl-4 pr-1.5">
        <span
          aria-hidden="true"
          className="shrink-0 select-none font-mono text-[13px] font-semibold text-primary"
        >
          &gt;_
        </span>

        <code
          tabIndex={0}
          className="min-w-0 flex-1 select-all overflow-x-auto whitespace-nowrap text-left font-mono text-[13px] leading-none text-foreground [scrollbar-width:none] focus-visible:outline-none [&::-webkit-scrollbar]:hidden"
        >
          {command}
        </code>

        <CopyButton
          content={command}
          className="shrink-0"
          variant="ghost"
          aria-label="Copy install command"
        />
      </div>
    </div>
  );
}
