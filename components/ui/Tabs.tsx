"use client";

import { useState, type ReactNode } from "react";

export interface TabDef {
  id: string;
  label: string;
  content: ReactNode;
}

export function Tabs({
  tabs,
  defaultTab,
}: {
  tabs: TabDef[];
  defaultTab?: string;
}) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.id);
  const activeTab = tabs.find((t) => t.id === active) ?? tabs[0];

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-1.5 border-b border-border">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab?.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`relative -mb-px rounded-t-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "text-brand"
                  : "text-text-tertiary hover:text-text-secondary"
              }`}
            >
              {tab.label}
              {isActive ? (
                <span className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-brand" />
              ) : null}
            </button>
          );
        })}
      </div>
      <div key={activeTab?.id} className="animate-fade-in">
        {activeTab?.content}
      </div>
    </div>
  );
}
