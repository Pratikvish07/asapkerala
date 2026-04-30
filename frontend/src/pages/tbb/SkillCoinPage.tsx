import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function SkillCoinPage() {
  return <TbbGenericModulePage config={getTbbPageConfig('skill-coin')} />;
}
