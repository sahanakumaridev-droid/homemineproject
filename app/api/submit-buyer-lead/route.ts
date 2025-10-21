import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.email || !body.fullName || !body.phone) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields: email, fullName, or phone',
        },
        { status: 400 }
      );
    }

    // Log the submission (in production, save to database)
    console.log('Buyer lead submitted:', body);

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Return success
    return NextResponse.json(
      {
        success: true,
        message: 'Lead submitted successfully',
        data: body,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Submission error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'An unexpected error occurred',
      },
      { status: 500 }
    );
  }
}
