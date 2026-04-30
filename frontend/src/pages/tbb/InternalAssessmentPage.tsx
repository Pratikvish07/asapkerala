import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function InternalAssessmentPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('internal-assessment')} />;
}
