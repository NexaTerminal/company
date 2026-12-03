import PortalHeader from '@/components/PortalHeader';
import PortalFooter from '@/components/PortalFooter';
import '@/styles/nexa-brand.css';

/** Site chrome for the free tools (replaces PublicLayout from nexa.mk). `.nexa-public` scopes the nexa.mk brand styles. */
export default function ToolShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <PortalHeader locale="mk" />
      <main id="main" className="flex-1 nexa-public nexa-tools">{children}</main>
      <PortalFooter locale="mk" />
    </div>
  );
}
