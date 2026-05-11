export async function POST(req: Request) {
  const body = await req.json()
  // TODO: Integrate with Cal.com, Calendly, or HubSpot
  // TODO: Send confirmation email via Resend
  // TODO: Add to CRM via HubSpot/Salesforce API
  console.log('Demo request:', body)
  return Response.json({ success: true, message: 'Demo request received' })
}
