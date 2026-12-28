// Blog içerik tipleri ve blok kısaltmaları. Metin içinde iki işaret kullanılabilir (rich-text.pipe.ts çevirir):
//   [bağlantı metni](/yol-yardim)  → site içi bağlantı
//   **kalın**                       → vurgu

export type BlogBlock =
  | { readonly type: 'p'; readonly text: string }
  | { readonly type: 'note'; readonly text: string }
  | { readonly type: 'list'; readonly items: readonly string[] }
  | { readonly type: 'steps'; readonly items: readonly { readonly title: string; readonly text: string }[] }
  | {
      readonly type: 'table';
      readonly caption: string;
      readonly head: readonly string[];
      readonly rows: readonly (readonly string[])[];
    };

export interface BlogSection {
  /** Sayfa içi bağlantı (#id): küçük harf, Türkçe karakter yok */
  readonly id: string;
  readonly heading: string;
  readonly blocks: readonly BlogBlock[];
}

export interface BlogContent {
  readonly intro: readonly string[];
  /** "Kısaca" kutusu */
  readonly keyPoints: readonly string[];
  readonly sections: readonly BlogSection[];
  /** Sayfada görünür ve FAQPage yapısal verisine yazılır */
  readonly faq: readonly { readonly q: string; readonly a: string }[];
}

export const p = (text: string): BlogBlock => ({ type: 'p', text });
export const note = (text: string): BlogBlock => ({ type: 'note', text });
export const list = (...items: string[]): BlogBlock => ({ type: 'list', items });
export const steps = (...items: [title: string, text: string][]): BlogBlock => ({
  type: 'steps',
  items: items.map(([title, text]) => ({ title, text })),
});
export const table = (caption: string, head: string[], ...rows: string[][]): BlogBlock => ({
  type: 'table',
  caption,
  head,
  rows,
});
export const section = (id: string, heading: string, ...blocks: BlogBlock[]): BlogSection => ({ id, heading, blocks });

/** Yazının tüm metin parçaları (okuma süresi ve testler için) */
export function allTexts(content: BlogContent): string[] {
  const blockTexts = (block: BlogBlock): readonly string[] => {
    switch (block.type) {
      case 'p':
      case 'note':
        return [block.text];
      case 'list':
        return block.items;
      case 'steps':
        return block.items.flatMap((item) => [item.title, item.text]);
      case 'table':
        return [block.caption, ...block.head, ...block.rows.flat()];
    }
  };
  return [
    ...content.intro,
    ...content.keyPoints,
    ...content.sections.flatMap((s) => [s.heading, ...s.blocks.flatMap(blockTexts)]),
    ...content.faq.flatMap((item) => [item.q, item.a]),
  ];
}
