import { TbbGenericModulePage } from './TbbGenericModulePage';
import { getTbbPageConfig } from '../../data/siteData';

export function PublishTimetablePage() {
  return <TbbGenericModulePage config={getTbbPageConfig('publish-timetable')} />;
}
