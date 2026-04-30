import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function GameZonePage() {
  return <TbbGenericModulePage config={getTbbPageConfig('game-zone')} />;
}
