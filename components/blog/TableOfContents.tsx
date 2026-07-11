'use client';

import React, { useEffect, useState } from 'react';
import { HeadingBlockWithId } from '@/content/blog/types';

interface TableOfContentsProps {
  headings: HeadingBlockWithId[];
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({ headings }) => {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? '');

  useEffect(() => {
    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-100px 0px -70% 0px', threshold: 0 }
    );

    headings.forEach((h) => {
      const el = document.getElementById(h.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav aria-label="Table of contents" className="hidden lg:block sticky top-[130px] max-h-[calc(100vh-160px)] overflow-y-auto">
      <p className="text-xs font-bold uppercase tracking-[0.1em] text-neutral-400 mb-3">On this page</p>
      <ul className="space-y-1 border-l-2 border-neutral-100">
        {headings.map((h) => (
          <li key={h.id} style={{ paddingLeft: h.level === 3 ? '1.5rem' : '1rem' }}>
            <a
              href={`#${h.id}`}
              className={`block py-1.5 text-sm leading-snug border-l-2 -ml-0.5 pl-3 transition-colors ${
                activeId === h.id
                  ? 'border-accent-500 text-primary-700 font-semibold'
                  : 'border-transparent text-neutral-500 hover:text-neutral-800'
              }`}
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default TableOfContents;
