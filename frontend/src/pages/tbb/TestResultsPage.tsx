import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function TestResultsPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('test-results')} />;
}
