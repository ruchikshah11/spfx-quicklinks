import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
import { IPropertyPaneConfiguration, PropertyPaneDropdown, PropertyPaneToggle, PropertyPaneSlider, PropertyPaneTextField } from '@microsoft/sp-property-pane';
import { IQuickLink } from '../../models/ILink';
import { ILayoutOptions } from '../../models/ILayout';
import { QuickLinks } from '../../common/components/QuickLinks/QuickLinks';
import { getLayout, getLayouts } from '../../data/layoutRegistry';
import '../../common/components/Layouts';

export interface IQuickLinksWebPartProps extends ILayoutOptions {
  title: string;
  layoutId: string;
  links: IQuickLink[];
}

export default class QuickLinksWebPart extends BaseClientSideWebPart<IQuickLinksWebPartProps> {
  public render(): void {
    const defaults = getLayout(this.properties.layoutId).defaults;
    const o = this.properties;
    const options: ILayoutOptions = {
      showTitle: o.showTitle ?? defaults.showTitle ?? true,
      showDescription: o.showDescription ?? defaults.showDescription ?? false,
      showIcon: o.showIcon ?? defaults.showIcon ?? true,
      showCallToAction: o.showCallToAction ?? false,
      iconSize: o.iconSize ?? defaults.iconSize ?? 100,
      customTemplate: o.customTemplate ?? defaults.customTemplate
    };
    ReactDom.render(React.createElement(QuickLinks, {
      title: o.title, links: o.links || [], layoutId: o.layoutId || 'grid', options, displayMode: this.displayMode,
      onTitleChange: (t: string) => { this.properties.title = t; },
      onLinksChange: (links: IQuickLink[]) => { this.properties.links = links; this.render(); }
    }), this.domElement);
  }

  protected onDispose(): void { ReactDom.unmountComponentAtNode(this.domElement); }
  protected get dataVersion(): Version { return Version.parse('1.0'); }

  // changing layout resets options to that layout's defaults
  protected onPropertyPaneFieldChanged(path: string, _old: unknown, value: unknown): void {
    if (path === 'layoutId') {
      const d = getLayout(value as string).defaults;
      Object.assign(this.properties, { showTitle: undefined, showDescription: undefined, showIcon: undefined, iconSize: undefined, customTemplate: d.customTemplate });
      this.context.propertyPane.refresh();
    }
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    const layout = getLayout(this.properties.layoutId);
    const fields: any[] = [
      PropertyPaneDropdown('layoutId', { label: 'Layout', options: getLayouts().map((l) => ({ key: l.id, text: l.name })), selectedKey: layout.id }),
      PropertyPaneToggle('showTitle', { label: 'Show title', checked: this.properties.showTitle ?? true })
    ];
    if (layout.supports.icon) {
      fields.push(PropertyPaneToggle('showIcon', { label: 'Show icon/image', checked: this.properties.showIcon ?? true }));
      fields.push(PropertyPaneSlider('iconSize', { label: 'Image/icon size', min: 24, max: 240, step: 4, value: this.properties.iconSize ?? layout.defaults.iconSize ?? 100 }));
    }
    if (layout.supports.description) fields.push(PropertyPaneToggle('showDescription', { label: 'Show description', checked: this.properties.showDescription ?? false }));
    if (layout.supports.callToAction) fields.push(PropertyPaneToggle('showCallToAction', { label: 'Show call to action', checked: this.properties.showCallToAction ?? false }));
    if (layout.supports.customTemplate)
      fields.push(PropertyPaneTextField('customTemplate', { label: 'HTML template', multiline: true, rows: 8, description: 'Tokens: {{title}} {{url}} {{description}} {{imageUrl}} {{altText}} {{callToAction}} {{target}}' }));
    return { pages: [{ header: { description: 'Quick links settings' }, groups: [{ groupName: 'Layout & options', groupFields: fields }] }] };
  }
}
