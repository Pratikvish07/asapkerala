import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function SkillPassportPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('skill-passport')} />;
}
