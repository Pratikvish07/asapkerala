import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function InterOfficeCommunicationPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('inter-office-communication')} />;
}
