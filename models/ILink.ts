export type ThumbnailType = 'image' | 'icon' | 'none';

export interface IQuickLink {
  id: string;
  title: string;
  url: string;
  description?: string;
  altText?: string;
  thumbnailType: ThumbnailType;
  imageUrl?: string;
  iconName?: string;
  openInNewTab: boolean;
  callToAction?: string;
}
