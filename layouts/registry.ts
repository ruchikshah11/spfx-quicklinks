import { ILayoutDefinition } from '../models/ILayout';

const layouts = new Map<string, ILayoutDefinition>();

export function registerLayout(def: ILayoutDefinition): void {
  layouts.set(def.id, def);
}
export function getLayout(id: string): ILayoutDefinition {
  return layouts.get(id) || (layouts.get('grid') as ILayoutDefinition);
}
export function getLayouts(): ILayoutDefinition[] {
  return Array.from(layouts.values());
}
