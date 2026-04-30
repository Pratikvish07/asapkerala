import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function PlacementManagementPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('placement-management')} />;
}
