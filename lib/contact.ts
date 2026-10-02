export const PUBLIC_CONTACT_LABEL = 'info@homemine.com';

const COMPOSE_TO = ['chris@homemine.com', 'chrisjonesdre@gmail.com'];

/** Opens Gmail compose to the private inboxes — public site always shows info@. */
export const CONTACT_MAIL_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(COMPOSE_TO.join(','))}`;
