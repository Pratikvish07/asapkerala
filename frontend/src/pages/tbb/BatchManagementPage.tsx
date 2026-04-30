import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function BatchManagementPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('batch-management')} />;
}
