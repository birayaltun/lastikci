import { Pipe, PipeTransform } from '@angular/core';

export interface RichSegment {
  readonly text: string;
  /** Site içi bağlantı (routerLink) */
  readonly href?: string;
  readonly strong?: boolean;
}

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

/** `[metin](/adres)` ve `**kalın**` işaretlerini parçalara ayırır; gerisi düz metindir. */
export function parseRichText(text: string): RichSegment[] {
  const segments: RichSegment[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    if (match.index > last) segments.push({ text: text.slice(last, match.index) });
    segments.push(match[1] !== undefined ? { text: match[1], href: match[2] } : { text: match[3], strong: true });
    last = match.index + match[0].length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
}

/** İşaretsiz düz metin (yapısal veri için) */
export const plainText = (text: string): string =>
  parseRichText(text)
    .map((segment) => segment.text)
    .join('');

@Pipe({ name: 'richText' })
export class RichTextPipe implements PipeTransform {
  transform(text: string): RichSegment[] {
    return parseRichText(text);
  }
}
