type LeadData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address?: string;
  buyOrSell?: string;
  propertyType?: string;
  priceRange?: string;
  timeline?: string;
  preApproved?: string;
  message?: string;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function infoRow(label: string, value: string) {
  return `
<div class="info-row">
  <div class="info-label">${label}</div>
  <div class="info-value">${value}</div>
</div>`;
}

export function buildLeadEmailSubject(data: LeadData) {
  const isBuyer = data.buyOrSell === 'buy';
  const base = isBuyer ? 'Property Inquiry' : 'Home Valuation Request';
  const addressPart = data.address ? ` - ${data.address}` : '';
  return `${base}${addressPart} from ${data.firstName} ${data.lastName}`;
}

export function buildLeadEmailHtml(data: LeadData) {
  const isBuyer = data.buyOrSell === 'buy';
  const leadType = data.buyOrSell ? (isBuyer ? 'BUYER LEAD' : 'SELLER LEAD') : 'NEW LEAD';
  const name = escapeHtml(`${data.firstName} ${data.lastName}`);
  const email = escapeHtml(data.email);
  const phone = escapeHtml(data.phone);

  const clientRows = [
    infoRow('Full Name', name),
    infoRow('Email', `<a href="mailto:${email}">${email}</a>`),
    infoRow('Phone', `<a href="tel:${phone}">${phone}</a>`),
    data.address ? infoRow('Property Address', escapeHtml(data.address)) : '',
  ].join('');

  const detailRows = [
    data.buyOrSell ? infoRow('Transaction Type', `<strong>${escapeHtml(data.buyOrSell.toUpperCase())}</strong>`) : '',
    data.propertyType ? infoRow('Property Type', escapeHtml(data.propertyType)) : '',
    data.priceRange ? infoRow('Price Range', escapeHtml(data.priceRange)) : '',
    data.timeline ? infoRow('Timeline', escapeHtml(data.timeline)) : '',
    data.preApproved ? infoRow('Pre-Approved', escapeHtml(data.preApproved)) : '',
  ].join('');

  const hasDetails = Boolean(data.buyOrSell || data.propertyType || data.priceRange || data.timeline || data.preApproved);

  return `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; background: #f8f9fa; padding: 0; margin: 0; }
.email-wrapper { background: #f8f9fa; padding: 40px 20px; }
.email-container { max-width: 650px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 8px 32px rgba(0,0,0,0.08); }
.header { background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%); padding: 48px 40px; text-align: center; }
.logo-svg { width: 56px; height: 56px; margin: 0 auto 12px; }
.logo { font-size: 28px; font-weight: 700; color: #ffffff; margin-bottom: 6px; letter-spacing: -0.5px; }
.header-subtitle { color: rgba(255,255,255,0.9); font-size: 15px; font-weight: 500; margin-bottom: 18px; }
.badge { display: inline-block; background: #10b981; color: #ffffff; padding: 8px 22px; border-radius: 24px; font-size: 13px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; }
.quick-actions { padding: 20px 40px 0; text-align: center; }
.btn { display: inline-block; padding: 12px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; text-decoration: none; margin: 0 6px; }
.btn-call { background: #10b981; color: #ffffff; }
.btn-email { background: #eff6ff; color: #1e3a8a; border: 1px solid #bfdbfe; }
.content { padding: 32px 40px 48px; }
.section-title { font-size: 18px; font-weight: 700; color: #1e293b; margin-bottom: 20px; padding-bottom: 10px; border-bottom: 2px solid #e2e8f0; }
.info-grid { width: 100%; }
.info-row { display: flex; margin-bottom: 10px; border-radius: 8px; overflow: hidden; }
.info-label { flex: 0 0 38%; padding: 14px 16px; background: #f1f5f9; font-weight: 600; color: #475569; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
.info-value { flex: 1; padding: 14px 16px; background: #f8fafc; color: #1e293b; font-size: 14px; }
.info-value a { color: #3b82f6; text-decoration: none; font-weight: 500; }
.highlight-box { background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%); padding: 20px; border-radius: 12px; margin-top: 24px; border-left: 4px solid #f59e0b; }
.highlight-label { font-weight: 700; color: #92400e; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 8px; }
.highlight-value { color: #78350f; font-size: 14px; line-height: 1.6; }
.divider { height: 1px; background: #e2e8f0; margin: 28px 0; }
.footer { background: #1e293b; padding: 28px 40px; text-align: center; }
.footer-text { color: #94a3b8; font-size: 13px; line-height: 1.6; margin: 4px 0; }
.footer-meta { color: #64748b; font-size: 12px; margin-top: 14px; padding-top: 14px; border-top: 1px solid #334155; }
@media only screen and (max-width: 600px) {
  .email-wrapper { padding: 16px 8px; }
  .header { padding: 32px 24px; }
  .content { padding: 24px 24px 36px; }
  .footer { padding: 24px 20px; }
  .info-row { flex-direction: column; }
  .info-label { flex: none; }
}
</style>
</head>
<body>
<div class="email-wrapper">
<div class="email-container">

<div class="header">
<svg class="logo-svg" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M32 8L8 28h6v24h16V40h4v12h16V28h6L32 8z" fill="white" stroke="white" stroke-width="2" stroke-linejoin="round"/>
<rect x="24" y="44" width="6" height="8" fill="#3b82f6"/>
<rect x="38" y="36" width="6" height="6" fill="#3b82f6"/>
<rect x="20" y="36" width="6" height="6" fill="#3b82f6"/>
</svg>
<div class="logo">HomeMine</div>
<div class="header-subtitle">Real Estate Professionals</div>
<span class="badge">${leadType}</span>
</div>

<div class="quick-actions">
<a href="tel:${phone}" class="btn btn-call">Call ${escapeHtml(data.firstName)}</a>
<a href="mailto:${email}" class="btn btn-email">Email ${escapeHtml(data.firstName)}</a>
</div>

<div class="content">
<div class="section-title">Client Information</div>
<div class="info-grid">${clientRows}</div>

${hasDetails ? `<div class="divider"></div>
<div class="section-title">Property Details</div>
<div class="info-grid">${detailRows}</div>` : ''}

${data.message ? `<div class="highlight-box">
<div class="highlight-label">Additional Message</div>
<div class="highlight-value">${escapeHtml(data.message).replace(/\n/g, '<br>')}</div>
</div>` : ''}
</div>

<div class="footer">
<div class="footer-text" style="color:#ffffff;font-weight:700;font-size:16px;">HomeMine</div>
<div class="footer-text">Professional Real Estate Services</div>
<div class="footer-text">homemine.com</div>
<div class="footer-meta">
Submitted: ${new Date().toLocaleString('en-US', { dateStyle: 'long', timeStyle: 'short' })}<br>
Automated notification &bull; Respond promptly for best results
</div>
</div>

</div>
</div>
</body>
</html>`;
}
