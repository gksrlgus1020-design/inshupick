import { formatKRW } from './inflation'

export async function sendTelegramNotification(text: string): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID
  if (!token || !chatId) return
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
    })
  } catch {
    // 텔레그램 실패는 조용히 처리
  }
}

export function formatConsultMessage(data: {
  name: string
  phone: string
  interest?: string
  preferred_time: string
  message?: string
  source?: string
  diagnosis_year?: number
  diagnosis_amount?: number
  current_value?: number
  utm_source?: string
  utm_campaign?: string
}): string {
  const time = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })
  const sourceLabel = data.source === 'jindan' ? '진단 유입' : '직접 신청'

  let diagLine = ''
  if (data.diagnosis_year && data.diagnosis_amount) {
    diagLine = `\n💰 진단: ${data.diagnosis_year}년 가입 / ${formatKRW(data.diagnosis_amount)}`
    if (data.current_value) diagLine += ` / 현재가치 ${formatKRW(data.current_value)}`
  }

  let utmLine = ''
  if (data.utm_source || data.utm_campaign) {
    utmLine = `\n📣 utm: ${[data.utm_source, data.utm_campaign].filter(Boolean).join(' / ')}`
  }

  return `📋 <b>새 상담 신청</b> [${sourceLabel}]

👤 이름: ${data.name}
📞 연락처: ${data.phone}
⏰ 통화 가능: ${data.preferred_time}
🔖 관심: ${data.interest ?? '보장가치 진단'}${diagLine}${utmLine}
💬 메모: ${data.message || '없음'}

🕐 신청 시간: ${time}`
}

export function formatAssetMessage(data: {
  name: string
  phone: string
  product: string
  goal?: string | null
  age_band?: string | null
  budget_band?: string | null
  contact_method?: string | null
  message?: string | null
  utm_source?: string | null
  utm_campaign?: string | null
}): string {
  const time = new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })
  const line = (label: string, v?: string | null) => (v ? `
${label}: ${v}` : '')
  const utm =
    data.utm_source || data.utm_campaign
      ? `
📣 utm: ${[data.utm_source, data.utm_campaign].filter(Boolean).join(' / ')}`
      : ''

  return `💼 <b>새 상담 신청</b>

👤 이름: ${data.name}
📞 연락처: ${data.phone}
🔖 관심 상품: ${data.product}${line('🎯 목적', data.goal)}${line('🎂 연령대', data.age_band)}${line('💰 월 예산', data.budget_band)}${line('💬 연락 방법', data.contact_method)}${utm}
📝 메모: ${data.message || '없음'}

🕐 신청 시간: ${time}`
}
