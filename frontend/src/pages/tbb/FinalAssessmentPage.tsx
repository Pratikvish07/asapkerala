import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function FinalAssessmentPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('final-assessment')} />;
}
