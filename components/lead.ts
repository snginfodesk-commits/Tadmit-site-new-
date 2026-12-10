// Single source of truth for lead delivery + contact links.
// Payloads are identical to the original ContactForm so n8n and the CRM keep receiving the same data.

export const N8N_WEBHOOK_URL = 'https://n8n.srv1270696.hstgr.cloud/webhook/594e4a2d-bc43-4f4d-9f5a-02f28afc9754';
// The new CRM (ironteam-crm, Supabase): public write-only lead intake. Sent in
// parallel with the old n8n flow, so nothing is lost while both run.
export const CRM_LEAD_URL = 'https://ironteam-crm.vercel.app/api/lead-create';

export const WHATSAPP_URL = 'https://wa.me/972548654555?text=%D7%94%D7%99%D7%99%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%93%D7%A8%D7%9A%20%D7%94%D7%90%D7%AA%D7%A8%20%D7%95%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%9E%D7%95%D7%A2%20%D7%A4%D7%A8%D7%98%D7%99%D7%9D';
export const WHATSAPP_COMMUNITY_URL = 'https://chat.whatsapp.com/CZxdM5QHuOhI8iyQMgCEVn';

// Sends the lead to both destinations in parallel. The visitor sees an error only when
// neither of them accepted it, so one system being down never blocks a lead the other received.
export async function submitLead(name: string, phone: string): Promise<void> {
  const post = (url: string, body: unknown) =>
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then((res) => res.ok, () => false);

  const [crmOk, n8nOk] = await Promise.all([
    post(CRM_LEAD_URL, { name, phone, source: 'אתר תדמית', page: 'contact' }),
    post(N8N_WEBHOOK_URL, { name, phone, timestamp: new Date().toISOString(), source: 'ironteam.co.il' }),
  ]);
  if (!crmOk && !n8nOk) throw new Error('Lead delivery failed');
}
