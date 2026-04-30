import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function SkillCardPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('skill-card')} />;
}
