export async function POST(req: Request) {
  const body = await req.json()
  // TODO: Save to database (Supabase/Planetscale)
  // TODO: Send welcome email via Resend
  // TODO: Add to Loops or ConvertKit sequence
  console.log('Waitlist signup:', body)
  return Response.json({ success: true, message: 'Added to waitlist' })
}
