import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function CertificateManagementPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('certificate-management')} />;
}
