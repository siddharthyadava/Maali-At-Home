import { updateSiteSettings } from "@/app/admin/actions";
import { getSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <div className="admin-heading"><div><span>Business details</span><h1>Website settings</h1><p>Update the contact details shown to visitors without editing the environment file.</p></div></div>
      <section className="admin-panel admin-settings-panel">
        <form className="admin-form" action={updateSiteSettings}>
          <div className="form-grid">
            <div className="field"><label htmlFor="settings-email">Contact email</label><input id="settings-email" name="email" type="email" defaultValue={settings.email} required /></div>
            <div className="field"><label htmlFor="settings-phone">Phone number</label><input id="settings-phone" name="phone" type="tel" defaultValue={settings.phone} required /></div>
            <div className="field"><label htmlFor="settings-whatsapp">WhatsApp number</label><input id="settings-whatsapp" name="whatsapp" type="tel" defaultValue={settings.whatsapp} required /><small>Include the country code, for example 91…</small></div>
            <div className="field"><label htmlFor="settings-address">Service area / address</label><input id="settings-address" name="address" defaultValue={settings.address ?? ""} placeholder="Gurugram and nearby areas" /></div>
            <div className="field"><label htmlFor="settings-instagram">Instagram URL</label><input id="settings-instagram" name="instagramUrl" type="url" defaultValue={settings.instagramUrl ?? ""} placeholder="https://instagram.com/..." /></div>
            <div className="field"><label htmlFor="settings-facebook">Facebook URL</label><input id="settings-facebook" name="facebookUrl" type="url" defaultValue={settings.facebookUrl ?? ""} placeholder="https://facebook.com/..." /></div>
          </div>
          <button className="button button-dark" type="submit">Save website settings</button>
        </form>
      </section>
      <div className="admin-alert"><strong>Environment values remain the fallback.</strong><p>If the database is temporarily unavailable, the website will safely use the contact details from <code>.env</code>.</p></div>
    </>
  );
}
