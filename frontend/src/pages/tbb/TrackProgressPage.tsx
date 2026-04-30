import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function TrackProgressPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('track-progress')} />;
}
