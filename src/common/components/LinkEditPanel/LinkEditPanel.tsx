import * as React from 'react';
import { Panel, PanelType } from '@fluentui/react/lib/Panel';
import { TextField } from '@fluentui/react/lib/TextField';
import { Toggle } from '@fluentui/react/lib/Toggle';
import { ChoiceGroup } from '@fluentui/react/lib/ChoiceGroup';
import { PrimaryButton, DefaultButton } from '@fluentui/react/lib/Button';
import { IQuickLink } from '../../../models/ILink';

export interface IEditPanelProps { link?: IQuickLink; onSave: (l: IQuickLink) => void; onDismiss: () => void; }

const blank = (): IQuickLink => ({ id: String(Date.now()), title: '', url: '', thumbnailType: 'icon', iconName: 'Link', openInNewTab: true });
const validUrl = (u: string): boolean => /^(https?:\/\/|\/|mailto:)/i.test(u.trim());

export const LinkEditPanel: React.FC<IEditPanelProps> = ({ link, onSave, onDismiss }) => {
  const [m, setM] = React.useState<IQuickLink>(link || blank());
  const set = (p: Partial<IQuickLink>): void => setM({ ...m, ...p });
  const urlError = m.url && !validUrl(m.url) ? 'Enter a valid http(s) or relative URL' : undefined;
  const ok = !!m.title.trim() && !!m.url && !urlError;

  return (
    <Panel isOpen type={PanelType.medium} headerText={link ? 'Edit link' : 'Add link'} onDismiss={onDismiss}
      isFooterAtBottom onRenderFooterContent={() => (
        <div style={{ display: 'flex', gap: 8 }}>
          <PrimaryButton text="Save" disabled={!ok} onClick={() => onSave(m)} />
          <DefaultButton text="Cancel" onClick={onDismiss} />
        </div>)}>
      <TextField label="Link URL" required value={m.url} errorMessage={urlError} onChange={(_, v) => set({ url: v || '' })} />
      <TextField label="Title" required value={m.title} onChange={(_, v) => set({ title: v || '' })} />
      <TextField label="Description" multiline rows={3} value={m.description} onChange={(_, v) => set({ description: v })} />
      <TextField label="Call to action" value={m.callToAction} onChange={(_, v) => set({ callToAction: v })} />
      <ChoiceGroup label="Thumbnail" selectedKey={m.thumbnailType}
        options={[{ key: 'image', text: 'Image URL' }, { key: 'icon', text: 'Icon' }, { key: 'none', text: 'None' }]}
        onChange={(_, o) => set({ thumbnailType: o?.key as IQuickLink['thumbnailType'] })} />
      {m.thumbnailType === 'image' && (<>
        <TextField label="Image URL" value={m.imageUrl} onChange={(_, v) => set({ imageUrl: v })} />
        <TextField label="Alternative text" value={m.altText} onChange={(_, v) => set({ altText: v })} />
      </>)}
      {m.thumbnailType === 'icon' && (
        <TextField label="Fluent icon name" description="e.g. Globe, Mail, Document, Link" value={m.iconName} onChange={(_, v) => set({ iconName: v })} />
      )}
      <Toggle label="Open in new tab" checked={m.openInNewTab} onChange={(_, c) => set({ openInNewTab: !!c })} />
    </Panel>
  );
};
