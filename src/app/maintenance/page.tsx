/**
 * Route `/maintenance`: the "currently under maintenance" tab, with a duck hard at work.
 *
 * Added at the human's request, 1 Dec 2026. The screen is in src/components/explore/MaintenanceScreen.tsx.
 */
import type { Metadata } from 'next';
import MaintenanceScreen from '@/components/explore/MaintenanceScreen';

/** Tab title for this page. */
export const metadata: Metadata = { title: 'Under maintenance · Chronodex' };

/**
 * The maintenance page.
 *
 * @returns The maintenance screen.
 */
export default function MaintenancePage() {
  return <MaintenanceScreen />;
}
