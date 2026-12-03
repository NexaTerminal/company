import ToolShell from '@/components/biznis/ToolShell';
import { BusinessTest } from '@/components/biznis/ClientTools';
import { toolMetadata } from '@/lib/biznis/meta';

export const metadata = toolMetadata(
  '/test-biznis',
  'Каков бизнис ми одговара? Бесплатен тест · Nexa',
  'Бесплатен тест за идни сопственици: колку сте претприемач, а колку вработен, Вашите топ 5 таленти, однос кон ризик и три типа бизнис што Ви одговараат — прилагодено за Македонија.',
);

export default function Page() {
  return <ToolShell><BusinessTest /></ToolShell>;
}
