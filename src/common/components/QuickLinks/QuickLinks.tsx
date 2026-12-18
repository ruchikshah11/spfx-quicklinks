import * as React from 'react';
import { DisplayMode } from '@microsoft/sp-core-library';
import { ActionButton } from '@fluentui/react/lib/Button';
import { IQuickLink } from '../../../models/ILink';
import { ILayoutOptions } from '../../../models/ILayout';
import { getLayout } from '../../../data/layoutRegistry';
import { LinkEditPanel } from '../LinkEditPanel/LinkEditPanel';
import styles from './QuickLinks.module.scss';
import '../Layouts'; // registers built-in layouts

export interface IQuickLinksProps {
  title: string;
  links: IQuickLink[];
  layoutId: string;
  options: ILayoutOptions;
  displayMode: DisplayMode;
  onTitleChange: (t: string) => void;
  onLinksChange: (links: IQuickLink[]) => void;
}

export const QuickLinks: React.FC<IQuickLinksProps> = (props) => {
  const { links, displayMode } = props;
  const editMode = displayMode === DisplayMode.Edit;
  const [editing, setEditing] = React.useState<IQuickLink | undefined>();
  const [panelOpen, setPanelOpen] = React.useState(false);
  const layout = getLayout(props.layoutId);
  const Layout = layout.component;

  const save = (l: IQuickLink): void => {
    const exists = links.some((x) => x.id === l.id);
    props.onLinksChange(exists ? links.map((x) => (x.id === l.id ? l : x)) : [...links, l]);
    setPanelOpen(false); setEditing(undefined);
  };
  const reorder = (from: number, to: number): void => {
    if (from === to) return;
    const next = links.slice(); const [moved] = next.splice(from, 1); next.splice(to, 0, moved);
    props.onLinksChange(next);
  };

  return (
    <div className={styles.root}>
      {(props.title || editMode) && (
        editMode
          ? <input className={styles.header} value={props.title} placeholder="Add a title" onChange={(e) => props.onTitleChange(e.target.value)} />
          : <div className={styles.header}>{props.title}</div>
      )}
      {links.length === 0 && <div className={styles.empty}>{editMode ? 'Add your first link.' : 'No links to show.'}</div>}
      <Layout links={links} options={props.options} editMode={editMode}
        onEdit={(l) => { setEditing(l); setPanelOpen(true); }}
        onRemove={(id) => props.onLinksChange(links.filter((x) => x.id !== id))}
        onReorder={reorder} />
      {editMode && <ActionButton iconProps={{ iconName: 'Add' }} text="Add links" onClick={() => { setEditing(undefined); setPanelOpen(true); }} />}
      {panelOpen && <LinkEditPanel link={editing} onSave={save} onDismiss={() => setPanelOpen(false)} />}
    </div>
  );
};
