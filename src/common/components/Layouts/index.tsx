import * as React from 'react';
import { Icon } from '@fluentui/react/lib/Icon';
import { IconButton } from '@fluentui/react/lib/Button';
import { ILayoutProps, ILayoutDefinition } from '../../../models/ILayout';
import { IQuickLink } from '../../../models/ILink';
import { registerLayout } from '../../../data/layoutRegistry';
import { renderTemplate, DEFAULT_CUSTOM_TEMPLATE } from '../../../helpers/templateEngine';
import styles from '../QuickLinks/QuickLinks.module.scss';

/* ---------- shared pieces ---------- */
const Thumb: React.FC<{ link: IQuickLink; size: number; showIcon: boolean }> = ({ link, size, showIcon }) => {
  if (!showIcon || link.thumbnailType === 'none') return null;
  if (link.thumbnailType === 'image' && link.imageUrl)
    return <img className={styles.thumbImg} src={link.imageUrl} alt={link.altText || ''} style={{ height: size }} />;
  return (
    <div className={styles.thumbIcon} style={{ height: size, fontSize: size * 0.5 }}>
      <Icon iconName={link.iconName || 'Link'} />
    </div>
  );
};

function makeLayout(variant: string, extra?: (p: ILayoutProps, l: IQuickLink) => JSX.Element | null) {
  const Layout: React.FC<ILayoutProps> = (p) => {
    const dragFrom = React.useRef<number>(-1);
    return (
      <div className={`${styles.layout} ${(styles as any)[variant]}`}>
        {p.links.map((l, i) => (
          <div
            key={l.id}
            className={styles.item}
            draggable={p.editMode}
            onDragStart={() => { dragFrom.current = i; }}
            onDragOver={(e) => p.editMode && e.preventDefault()}
            onDrop={() => p.editMode && dragFrom.current > -1 && p.onReorder(dragFrom.current, i)}
          >
            <a
              href={p.editMode ? undefined : l.url}
              target={l.openInNewTab ? '_blank' : '_self'}
              rel={l.openInNewTab ? 'noopener noreferrer' : undefined}
              className={styles.link}
              data-interception="off"
            >
              <Thumb link={l} size={p.options.iconSize} showIcon={p.options.showIcon} />
              <div className={styles.text}>
                {p.options.showTitle && <div className={styles.title}>{l.title}</div>}
                {p.options.showDescription && l.description && <div className={styles.desc}>{l.description}</div>}
                {p.options.showCallToAction && l.callToAction && <span className={styles.cta}>{l.callToAction}</span>}
                {extra && extra(p, l)}
              </div>
            </a>
            {p.editMode && (
              <div className={styles.toolbar}>
                <IconButton iconProps={{ iconName: 'Edit' }} title="Edit" onClick={() => p.onEdit(l)} />
                <IconButton iconProps={{ iconName: 'Delete' }} title="Remove" onClick={() => p.onRemove(l.id)} />
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };
  return Layout;
}

const all = { description: true, icon: true, callToAction: true };

/* ---------- built-in layouts (same set as OOTB) ---------- */
const defs: ILayoutDefinition[] = [
  { id: 'filmstrip', name: 'Filmstrip', component: makeLayout('filmstrip'),
    defaults: { showTitle: true, showDescription: false, showIcon: true, iconSize: 140 }, supports: all },
  { id: 'grid', name: 'Grid', component: makeLayout('grid'),
    defaults: { showTitle: true, showDescription: true, showIcon: true, iconSize: 120 }, supports: all },
  { id: 'compact', name: 'Compact', component: makeLayout('compact'),
    defaults: { showTitle: true, showDescription: false, showIcon: true, iconSize: 32 }, supports: { description: false, icon: true, callToAction: false } },
  { id: 'list', name: 'List', component: makeLayout('list'),
    defaults: { showTitle: true, showDescription: true, showIcon: true, iconSize: 48 }, supports: all },
  { id: 'button', name: 'Button', component: makeLayout('button'),
    defaults: { showTitle: true, showDescription: false, showIcon: true, iconSize: 24 }, supports: { description: false, icon: true, callToAction: false } },
  { id: 'tiles', name: 'Tiles', component: makeLayout('tiles'),
    defaults: { showTitle: true, showDescription: false, showIcon: true, iconSize: 120 }, supports: { description: false, icon: true, callToAction: false } }
];

/* ---------- custom (HTML template) layout ---------- */
const CustomLayout: React.FC<ILayoutProps> = (p) => (
  <div className={`${styles.layout} ${styles.grid}`}>
    {p.links.map((l) => (
      <div key={l.id} className={styles.item}>
        <div dangerouslySetInnerHTML={{ __html: renderTemplate(p.options.customTemplate || DEFAULT_CUSTOM_TEMPLATE, l) }} />
        {p.editMode && (
          <div className={styles.toolbar}>
            <IconButton iconProps={{ iconName: 'Edit' }} onClick={() => p.onEdit(l)} />
            <IconButton iconProps={{ iconName: 'Delete' }} onClick={() => p.onRemove(l.id)} />
          </div>
        )}
      </div>
    ))}
  </div>
);
defs.push({ id: 'custom', name: 'Custom template (HTML)', component: CustomLayout,
  defaults: { customTemplate: DEFAULT_CUSTOM_TEMPLATE }, supports: { description: false, icon: false, callToAction: false, customTemplate: true } });

defs.forEach(registerLayout);
