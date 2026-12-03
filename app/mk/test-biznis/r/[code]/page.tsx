import ToolShell from '@/components/biznis/ToolShell';
import { BusinessTestShared } from '@/components/biznis/ClientTools';
import { toolMetadata } from '@/lib/biznis/meta';

export const metadata = toolMetadata(
  '/test-biznis',
  'Каков бизнис ми одговара? · Резултат · Nexa',
  'Погледнете го резултатот и направете го бесплатниот тест: свој бизнис или работа, три типа бизнис што Ви одговараат и Вашите силни страни.',
  { robots: { index: false, follow: true } },
);

export default function Page() {
  return <ToolShell><BusinessTestShared /></ToolShell>;
}
