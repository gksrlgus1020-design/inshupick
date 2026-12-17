import { NextRequest, NextResponse } from 'next/server'
import { createServiceClient } from '@/lib/supabase'
import { sendTelegramNotification } from '@/lib/telegram'

/**
 * 2단계 — 선택 정보 채우기.
 *
 * 1단계에서 이름·연락처만 받고 접수를 끝냈기 때문에, 나머지는 완료 화면에서
 * 천천히 받습니다. 안 쓰고 넘어가도 접수는 이미 끝난 상태입니다.
 *
 * 보안
 *  · id 는 UUID 라 추측할 수 없고, 브라우저 sessionStorage 에만 있습니다. URL 에 넣지 않습니다.
 *  · 접수 직후 2시간 안에만 채울 수 있습니다. 오래된 건을 남이 덮어쓰지 못하게.
 *  · 이미 내용이 채워진 건은 다시 덮어쓰지 않습니다.
 *  · 이름·연락처 같은 1단계 값은 이 라우트로 바꿀 수 없습니다.
 */

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const WINDOW_MS = 2 * 60 * 60 * 1000

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const clip = (v: unknown, max: number): string | null => {
  if (typeof v !== 'string') return null
  const t = v.trim()
  return t ? t.slice(0, max) : null
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { id, goal, age_band, budget_band, call_time, message } = body

    if (typeof id !== 'string' || !UUID.test(id)) {
      return NextResponse.json({ error: '잘못된 요청입니다.' }, { status: 400 })
    }

    const detail = [
      clip(goal, 60) ? `목적: ${clip(goal, 60)}` : null,
      clip(age_band, 20) ? `연령대: ${clip(age_band, 20)}` : null,
      clip(budget_band, 30) ? `월 예산: ${clip(budget_band, 30)}` : null,
      clip(call_time, 40) ? `통화 가능: ${clip(call_time, 40)}` : null,
      clip(message, 500) ? `메모: ${clip(message, 500)}` : null,
    ]
      .filter(Boolean)
      .join(' | ')

    if (!detail) return NextResponse.json({ success: true, skipped: true })

    const supabase = createServiceClient()

    const { data: row, error: readErr } = await supabase
      .from('consultations')
      .select('id, created_at, message, name')
      .eq('id', id)
      .maybeSingle()

    if (readErr || !row) {
      // 어떤 건인지 알려주지 않는다
      return NextResponse.json({ success: true })
    }

    // 접수 직후에만 채울 수 있다
    const age = Date.now() - new Date(row.created_at as string).getTime()
    if (age > WINDOW_MS) return NextResponse.json({ success: true })

    // 이미 채워진 건은 덮어쓰지 않는다
    if (row.message) return NextResponse.json({ success: true })

    const { error: updErr } = await supabase
      .from('consultations')
      .update({ message: detail })
      .eq('id', id)

    if (updErr) {
      console.error('[lead/detail] update', updErr.code, updErr.message)
      return NextResponse.json({ success: true })
    }

    await sendTelegramNotification(
      `📝 <b>추가 정보가 들어왔습니다</b>\n\n` +
        `👤 ${String(row.name ?? '').slice(0, 1)}***\n` +
        `${detail.split(' | ').join('\n')}`
    )

    return NextResponse.json({ success: true })
  } catch (e) {
    console.error('[lead/detail]', e)
    return NextResponse.json({ success: true })
  }
}

export async function GET() {
  return NextResponse.json({ error: '지원하지 않는 요청입니다.' }, { status: 405 })
}
