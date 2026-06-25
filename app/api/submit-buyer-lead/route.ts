import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    // Validate required fields — first name plus at least one contact method.
    // Last name is optional so the lead is never rejected for omitting it.
    if (!data.firstName || (!data.email && !data.phone)) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Email sending is disabled on this deployment (outbound SMTP is blocked).
    // Logged here so leads aren't silently lost until email is re-enabled.
    console.log('New buyer lead received (email disabled):', JSON.stringify(data));

    return NextResponse.json({ success: true, message: 'Lead submitted successfully' });
  } catch (error) {
    console.error('Lead submission error:', error);
    const message = error instanceof Error ? error.message : 'Failed to process lead';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
