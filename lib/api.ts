// API utility for handling form submissions
// Automatically uses PHP endpoint in production, Node.js API in development

export async function submitLead(data: any) {
  // Check if we're in production (GoDaddy) or development
  const isProduction = process.env.NODE_ENV === 'production' || typeof window !== 'undefined' && !window.location.hostname.includes('localhost');
  
  // Use PHP endpoint in production, Node.js API in development
  const endpoint = isProduction ? '/sendmail.php' : '/api/submit-lead/';
  
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Submission failed' }));
    throw new Error(errorData.error || 'Submission failed');
  }

  return response.json();
}

export async function submitBuyerLead(data: any) {
  // Check if we're in production (GoDaddy) or development
  const isProduction = process.env.NODE_ENV === 'production' || typeof window !== 'undefined' && !window.location.hostname.includes('localhost');
  
  // Use PHP endpoint in production, Node.js API in development
  const endpoint = isProduction ? '/sendmail.php' : '/api/submit-buyer-lead/';
  
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ error: 'Submission failed' }));
    throw new Error(errorData.error || 'Submission failed');
  }

  return response.json();
}
