import { BlogPost, ContentBlock, HeadingBlockWithId } from './types';

const WORDS_PER_MINUTE = 200;

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function blockWordCount(block: ContentBlock): number {
  switch (block.type) {
    case 'paragraph':
      return block.text.split(/\s+/).filter(Boolean).length;
    case 'heading':
      return block.text.split(/\s+/).filter(Boolean).length;
    case 'list':
      return block.items.join(' ').split(/\s+/).filter(Boolean).length;
    case 'calloutBox':
      return `${block.title ?? ''} ${block.text ?? ''} ${(block.stats ?? []).map((s) => `${s.label} ${s.value}`).join(' ')}`
        .split(/\s+/)
        .filter(Boolean).length;
    case 'comparisonTable':
      return block.rows
        .flat()
        .concat(block.columns)
        .join(' ')
        .split(/\s+/)
        .filter(Boolean).length;
    case 'quote':
      return block.text.split(/\s+/).filter(Boolean).length;
    case 'faq':
      return block.items
        .map((i) => `${i.question} ${i.answer}`)
        .join(' ')
        .split(/\s+/)
        .filter(Boolean).length;
    case 'ctaInline':
      return `${block.heading} ${block.subtext ?? ''}`.split(/\s+/).filter(Boolean).length;
    case 'calculatorEmbed':
      return 0;
    default:
      return 0;
  }
}

export function getReadingTime(post: Pick<BlogPost, 'content'>): number {
  const words = post.content.reduce((sum, block) => sum + blockWordCount(block), 0);
  return Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
}

/**
 * Derives stable, unique anchor ids from heading blocks at build time, keyed
 * by the block's index in `content`. Shared by the TOC and the article
 * renderer so both land on the exact same ids for the exact same headings.
 */
export function buildHeadingIdMap(content: ContentBlock[]): Map<number, string> {
  const seen = new Map<string, number>();
  const ids = new Map<number, string>();
  content.forEach((block, index) => {
    if (block.type !== 'heading') return;
    const base = slugify(block.text);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    ids.set(index, count === 0 ? base : `${base}-${count}`);
  });
  return ids;
}

export function getHeadingsWithIds(post: Pick<BlogPost, 'content'>): HeadingBlockWithId[] {
  const idMap = buildHeadingIdMap(post.content);
  return post.content
    .map((block, index) => ({ block, index }))
    .filter((entry): entry is { block: Extract<ContentBlock, { type: 'heading' }>; index: number } => entry.block.type === 'heading')
    .map(({ block, index }) => ({ level: block.level, text: block.text, id: idMap.get(index)! }));
}
