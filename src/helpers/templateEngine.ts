import { IQuickLink } from '../models/ILink';

const esc = (s: string = ''): string =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const safeUrl = (u: string = ''): string => (/^(https?:\/\/|\/|mailto:)/i.test(u.trim()) ? u.trim() : '#');

/** Tokens: {{title}} {{url}} {{description}} {{imageUrl}} {{altText}} {{callToAction}} {{target}} {{icon}} */
export function renderTemplate(template: string, link: IQuickLink): string {
  const map: Record<string, string> = {
    title: esc(link.title),
    url: esc(safeUrl(link.url)),
    description: esc(link.description),
    imageUrl: esc(safeUrl(link.imageUrl)),
    altText: esc(link.altText || link.title),
    callToAction: esc(link.callToAction),
    icon: esc(link.iconName),
    target: link.openInNewTab ? '_blank" rel="noopener noreferrer' : '_self'
  };
  return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (_m, k: string) => (k in map ? map[k] : ''));
}

export const DEFAULT_CUSTOM_TEMPLATE =
  '<a class="ql-card" href="{{url}}" target="{{target}}"><img src="{{imageUrl}}" alt="{{altText}}" /><strong>{{title}}</strong><span>{{description}}</span></a>';
