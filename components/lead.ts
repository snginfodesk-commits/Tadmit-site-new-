// Single source of truth for lead delivery + contact links.

// The company CRM (iron-crm): public write-only lead intake. The old n8n webhook was retired
// with the move to this CRM, so leads are no longer sent there.
export const CRM_LEAD_URL = 'https://ironteam-crm.vercel.app/api/lead-create';

export const WHATSAPP_URL = 'https://wa.me/972548654555?text=%D7%94%D7%99%D7%99%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D';
export const WHATSAPP_COMMUNITY_URL = 'https://chat.whatsapp.com/CZxdM5QHuOhI8iyQMgCEVn';

// Sends the lead to the CRM. Throws when the CRM did not accept it, so the form can show an error.
export async function submitLead(name: string, phone: string): Promise<void> {
  const res = await fetch(CRM_LEAD_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, phone, source: 'אתר תדמית', page: 'contact' }),
  });
  if (!res.ok) throw new Error(`Lead delivery failed (${res.status})`);
}
