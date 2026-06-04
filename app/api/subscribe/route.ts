import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    ok: false,
    message: 'Email/SMS capture is intentionally disabled for V1. Connect Klaviyo, Mailchimp, Beehiiv, or Twilio before launch.'
  }, { status: 501 });
}
