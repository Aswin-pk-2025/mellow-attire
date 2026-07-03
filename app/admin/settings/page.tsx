import { AdminPageHeader } from "@/components/admin/page-header";
import { Card } from "@/components/admin/ui";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

function Field({ label, defaultValue, placeholder }: { label: string; defaultValue?: string; placeholder?: string }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs uppercase tracking-luxe text-muted-foreground">{label}</label>
      <Input defaultValue={defaultValue} placeholder={placeholder} />
    </div>
  );
}

export default function AdminSettingsPage() {
  return (
    <div>
      <AdminPageHeader title="Settings" subtitle="Store configuration" />
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Store Information">
          <div className="grid gap-4">
            <Field label="Store Name" defaultValue="Mellow Attire" />
            <Field label="Tagline" defaultValue="Wear Beyond Trends" />
            <Field label="Support Email" defaultValue="care@mellowattire.com" />
            <Field label="Address" defaultValue="MG Road, Kochi, Kerala 682016" />
          </div>
        </Card>

        <Card title="WhatsApp & Contact">
          <div className="grid gap-4">
            <Field label="Business WhatsApp Number" defaultValue="919876543210" />
            <Field label="Phone" defaultValue="+91 98765 43210" />
            <p className="text-xs text-muted-foreground">
              Stored in <code className="text-gold">NEXT_PUBLIC_WHATSAPP_NUMBER</code>. Used for the
              checkout redirect and floating chat button.
            </p>
          </div>
        </Card>

        <Card title="Social Links">
          <div className="grid gap-4">
            <Field label="Instagram" placeholder="https://instagram.com/mellowattire" />
            <Field label="Facebook" placeholder="https://facebook.com/mellowattire" />
            <Field label="Twitter / X" placeholder="https://x.com/mellowattire" />
          </div>
        </Card>

        <Card title="SEO Defaults">
          <div className="grid gap-4">
            <Field label="Default SEO Title" defaultValue="Mellow Attire — Wear Beyond Trends" />
            <Field label="Default SEO Description" defaultValue="Quiet-luxury fashion, made to outlast the season." />
            <Field label="Keywords" defaultValue="quiet luxury, premium fashion, linen" />
          </div>
        </Card>

        <Card title="Branding">
          <div className="grid gap-4">
            <Field label="Logo URL" placeholder="/logo.png" />
            <Field label="Favicon URL" placeholder="/favicon.ico" />
          </div>
        </Card>

        <Card title="Email Settings">
          <div className="grid gap-4">
            <Field label="SMTP Host" placeholder="smtp.provider.com" />
            <Field label="From Address" placeholder="orders@mellowattire.com" />
          </div>
        </Card>
      </div>

      <div className="mt-6">
        <Button variant="gold">Save Settings</Button>
      </div>
    </div>
  );
}
