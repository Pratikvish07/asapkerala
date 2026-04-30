import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function SubscriptionManagementPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('subscription-management')} />;
}
