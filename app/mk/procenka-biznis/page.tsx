import ToolShell from '@/components/biznis/ToolShell';
import { BusinessValuation } from '@/components/biznis/ClientTools';
import { toolMetadata } from '@/lib/biznis/meta';

export const metadata = toolMetadata(
  '/procenka-biznis',
  'Колку вреди мојот бизнис? Бесплатна проценка · Nexa',
  'Бесплатна индикативна проценка на вредноста на Вашиот бизнис — опсег од X до Y €, според мултипликатори, идни парични текови и средства, прилагодено за Македонија.',
);

export default function Page() {
  return <ToolShell><BusinessValuation /></ToolShell>;
}
