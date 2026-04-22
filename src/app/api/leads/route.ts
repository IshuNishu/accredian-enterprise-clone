import { NextRequest, NextResponse } from 'next/server'

// In-memory store (swap for MongoDB/Supabase/Postgres in production)
const leads: Record<string, unknown>[] = []

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { name, email, company } = body

    if (!name || !email || !company) {
      return NextResponse.json(
        { error: 'Missing required fields: name, email, company' },
        { status: 400 }
      )
    }

    const lead = {
      ...body,
      id: `lead_${Date.now()}`,
      submittedAt: new Date().toISOString(),
      source: 'enterprise-landing-page',
    }

    leads.push(lead)

    // Log for now — replace with DB insert or email notification
    console.log('[LEAD CAPTURED]', lead)

    return NextResponse.json(
      { success: true, message: 'Thank you! We will be in touch within 24 hours.', id: lead.id },
      { status: 201 }
    )
  } catch (err) {
    console.error('[LEAD ERROR]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  // Admin endpoint — protect with auth middleware in production
  return NextResponse.json({ leads, total: leads.length }, { status: 200 })
}
