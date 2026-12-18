import * as React from 'react';
import { IQuickLink } from './ILink';

export interface ILayoutOptions {
  showTitle: boolean;
  showDescription: boolean;
  showIcon: boolean;
  showCallToAction: boolean;
  iconSize: number;            // px
  customTemplate?: string;     // used by the "custom" layout
}

export interface ILayoutProps {
  links: IQuickLink[];
  options: ILayoutOptions;
  editMode: boolean;
  onEdit: (link: IQuickLink) => void;
  onRemove: (id: string) => void;
  onReorder: (fromIndex: number, toIndex: number) => void;
}

/** A layout = a template. Register new ones without touching the web part. */
export interface ILayoutDefinition {
  id: string;
  name: string;
  component: React.ComponentType<ILayoutProps>;
  defaults: Partial<ILayoutOptions>;
  /** which property pane toggles make sense for this layout */
  supports: { description: boolean; icon: boolean; callToAction: boolean; customTemplate?: boolean };
}
