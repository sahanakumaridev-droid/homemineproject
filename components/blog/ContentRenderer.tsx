import React from 'react';
import Link from 'next/link';
import { ContentBlock } from '@/content/blog/types';
import { buildHeadingIdMap } from '@/content/blog/utils';
import { renderInlineText } from './inlineLink';
import { CommissionCalculator } from './CommissionCalculator';
import { NetProceedsCalculator } from './NetProceedsCalculator';

const calloutStyles: Record<string, string> = {
  info: 'bg-primary-50 ring-1 ring-primary-100 text-primary-900',
  stat: 'bg-neutral-900 text-white',
  highlight: 'bg-accent-50 ring-1 ring-accent-100 text-neutral-900',
  warning: 'bg-amber-50 ring-1 ring-amber-200 text-amber-900',
};

function CalloutIcon({ variant }: { variant: string }) {
  if (variant === 'warning') {
    return (
      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m0 3.75h.008M10.29 3.86L1.82 18a1.5 1.5 0 001.29 2.25h17.78a1.5 1.5 0 001.29-2.25L13.71 3.86a1.5 1.5 0 00-2.42 0z" />
      </svg>
    );
  }
  return (
    <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

interface ContentRendererProps {
  content: ContentBlock[];
}

export const ContentRenderer: React.FC<ContentRendererProps> = ({ content }) => {
  const idMap = buildHeadingIdMap(content);

  return (
    <div className="content-custom">
      {content.map((block, index) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={index} className="text-[18px] leading-relaxed text-neutral-700 mb-5">
                {renderInlineText(block.text)}
              </p>
            );

          case 'heading': {
            const id = idMap.get(index);
            const Tag = block.level === 2 ? 'h2' : 'h3';
            return (
              <Tag
                key={index}
                id={id}
                className={`font-display font-extrabold text-neutral-900 scroll-mt-[130px] ${
                  block.level === 2 ? 'text-[clamp(22px,3vw,30px)] mt-10 mb-4' : 'text-xl mt-8 mb-3'
                }`}
              >
                {block.text}
              </Tag>
            );
          }

          case 'list':
            return (
              <ul
                key={index}
                className={`mb-5 space-y-2 pl-5 text-[18px] leading-relaxed text-neutral-700 ${
                  block.style === 'number' ? 'list-decimal' : 'list-disc'
                }`}
              >
                {block.items.map((item, i) => (
                  <li key={i}>{renderInlineText(item)}</li>
                ))}
              </ul>
            );

          case 'calloutBox':
            return (
              <div key={index} className={`rounded-2xl p-6 mb-6 ${calloutStyles[block.variant]}`}>
                <div className="flex items-start gap-3">
                  <CalloutIcon variant={block.variant} />
                  <div className="flex-1">
                    {block.title && <p className="font-bold text-lg mb-1">{block.title}</p>}
                    {block.stats && block.stats.length > 0 && (
                      <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-3">
                        {block.stats.map((s, i) => (
                          <div key={i}>
                            <dt className={`text-xs uppercase tracking-wide ${block.variant === 'stat' ? 'text-white/60' : 'text-neutral-500'}`}>
                              {s.label}
                            </dt>
                            <dd className="text-xl font-extrabold tabular-nums">{s.value}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    {block.text && <p className="leading-relaxed">{renderInlineText(block.text)}</p>}
                  </div>
                </div>
              </div>
            );

          case 'comparisonTable':
            return (
              <div key={index} className="mb-6 overflow-x-auto rounded-2xl ring-1 ring-neutral-200">
                {block.caption && (
                  <p className="px-5 py-3 text-sm font-bold text-neutral-500 bg-neutral-50 border-b border-neutral-200">
                    {block.caption}
                  </p>
                )}
                <table className="w-full text-left text-[16px]">
                  <thead>
                    <tr className="bg-neutral-50">
                      {block.columns.map((col, i) => (
                        <th key={i} className="px-5 py-3 font-bold text-neutral-700 whitespace-nowrap">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-t border-neutral-100">
                        {row.map((cell, c) => (
                          <td key={c} className={`px-5 py-3 ${c === 0 ? 'font-semibold text-neutral-800' : 'text-neutral-600'}`}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          case 'quote':
            return (
              <blockquote key={index} className="mb-6 border-l-4 border-accent-500 bg-neutral-50 rounded-r-xl px-6 py-5">
                <p className="text-xl font-display font-bold text-neutral-900 italic">&ldquo;{block.text}&rdquo;</p>
                {block.attribution && <p className="mt-2 text-sm font-semibold text-neutral-500">— {block.attribution}</p>}
              </blockquote>
            );

          case 'calculatorEmbed':
            return (
              <div key={index} className="mb-8 -mx-2 sm:mx-0">
                {block.heading && (
                  <h3 className="font-display font-bold text-xl text-neutral-900 mb-4">{block.heading}</h3>
                )}
                {block.calculator === 'commission' ? <CommissionCalculator compact /> : <NetProceedsCalculator compact />}
              </div>
            );

          case 'ctaInline':
            return (
              <div
                key={index}
                className="mb-8 rounded-2xl bg-gradient-to-br from-primary-700 to-primary-800 p-8 text-center"
              >
                <h3 className="font-display font-bold text-2xl text-white">{block.heading}</h3>
                {block.subtext && <p className="mt-2 text-primary-100">{block.subtext}</p>}
                <div className="mt-5 flex flex-wrap gap-3 justify-center">
                  <Link
                    href={block.primaryHref}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-bold text-white bg-accent-500 hover:bg-accent-600 shadow-lg shadow-accent-500/25 transition-all hover:-translate-y-0.5"
                  >
                    {block.primaryLabel}
                  </Link>
                  {block.secondaryLabel && block.secondaryHref && (
                    <Link
                      href={block.secondaryHref}
                      className="inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-bold text-white bg-white/10 hover:bg-white/20 border-2 border-white/30 transition-all"
                    >
                      {block.secondaryLabel}
                    </Link>
                  )}
                </div>
              </div>
            );

          case 'faq':
            return (
              <div key={index} className="mb-6 space-y-3">
                {block.items.map((item, i) => (
                  <details key={i} className="group rounded-xl bg-neutral-50 ring-1 ring-neutral-100 open:ring-primary-200">
                    <summary className="cursor-pointer list-none flex items-center justify-between gap-4 px-5 py-4 font-bold text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-xl">
                      {item.question}
                      <svg
                        className="w-5 h-5 flex-shrink-0 text-primary-600 transition-transform group-open:rotate-45"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                      </svg>
                    </summary>
                    <p className="px-5 pb-4 text-neutral-600 leading-relaxed">{item.answer}</p>
                  </details>
                ))}
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};

export default ContentRenderer;
