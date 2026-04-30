import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function VirtualRealityPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('virtual-reality')} />;
}
