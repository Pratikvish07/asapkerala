import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function MediaGalleryPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('media-gallery')} />;
}
