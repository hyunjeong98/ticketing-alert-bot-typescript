import { NextRequest, NextResponse } from 'next/server'
import { listScheduleAlerts } from '../../../../../lib/db'

export const dynamic = 'force-dynamic'

export async function GET(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: idParam } = await params
  const alerts = await listScheduleAlerts(Number(idParam))
  return NextResponse.json(alerts)
}
