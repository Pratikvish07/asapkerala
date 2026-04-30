import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function InternshipManagementPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('internship-management')} />;
}
