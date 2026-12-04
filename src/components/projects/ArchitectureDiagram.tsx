'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Database, Globe, Server, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ArchitectureNode } from '@/types/portfolio';

const LAYER_STYLES: Record<
  ArchitectureNode['layer'],
  { icon: React.ComponentType<{ className?: string }>; badge: string }
> = {
  client: {
    icon: Globe,
    badge: 'Client Layer',
  },
  api: {
    icon: Shield,
    badge: 'API & Auth',
  },
  service: {
    icon: Server,
    badge: 'Domain Service',
  },
  data: {
    icon: Database,
    badge: 'Persistence',
  },
};

export function ArchitectureDiagram({
  nodes,
  summary,
}: {
  nodes?: ArchitectureNode[];
  summary?: string | null;
}) {
  const [activeId, setActiveId] = useState<string | null>(nodes?.[0]?.id ?? null);

  if (!nodes || nodes.length === 0) {
    return summary ? (
      <p className="text-sm leading-relaxed text-[var(--text-muted)]">{summary}</p>
    ) : null;
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-3 md:grid-cols-4">
        {nodes.map((node, index) => {
          const meta = LAYER_STYLES[node.layer];
          const Icon = meta.icon;
          const active = activeId === node.id;

          return (
            <div key={node.id} className="relative flex items-stretch">
              <motion.button
                type="button"
                onClick={() => setActiveId(node.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  'flex w-full flex-col justify-between rounded-xl border p-4 text-left transition-colors',
                  active
                    ? 'border-[var(--primary)] bg-[var(--primary)]/10'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--primary)]/50'
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--primary)]">
                      {meta.badge}
                    </span>
                    <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                    {node.label}
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {node.detail}
                </p>
              </motion.button>

              {index < nodes.length - 1 && (
                <div
                  aria-hidden="true"
                  className="hidden items-center justify-center px-1 text-[var(--accent)] md:flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {summary && (
        <p className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-xs leading-relaxed text-[var(--text-muted)]">
          {summary}
        </p>
      )}
    </div>
  );
}
