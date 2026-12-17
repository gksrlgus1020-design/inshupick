-- 마이그레이션: 동의 항목 분리 저장
-- Supabase 대시보드 > SQL Editor 에서 실행하세요
-- 기존 데이터·컬럼은 그대로 유지됩니다 (ADD COLUMN IF NOT EXISTS)
--
-- 왜 필요한가
--   개인정보보호법상 필수 동의(상담 진행)와 선택 동의(마케팅 수신)는
--   분리해서 받아야 하고, 동의 여부와 동의 시각을 증빙으로 남겨야 합니다.
--   지금까지는 폼에 체크박스 하나뿐이라 저장되는 값이 없었습니다.

ALTER TABLE public.consultations
  -- 필수 동의 (개인정보 수집·이용). 체크 없이는 접수되지 않습니다.
  ADD COLUMN IF NOT EXISTS consent_privacy      boolean,
  ADD COLUMN IF NOT EXISTS consent_privacy_at   timestamptz,
  -- 선택 동의 (문자·카카오톡 마케팅 수신). 없어도 접수됩니다.
  ADD COLUMN IF NOT EXISTS consent_marketing    boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS consent_marketing_at timestamptz;

COMMENT ON COLUMN public.consultations.consent_privacy
  IS '개인정보 수집·이용 동의 (필수). 접수 시점에 true 로 기록.';
COMMENT ON COLUMN public.consultations.consent_marketing
  IS '마케팅 정보 수신 동의 (선택). 기본 false. 광고성 정보 발송 전 반드시 확인할 것.';

-- 마케팅 수신 동의자만 추리는 조회가 잦으므로 인덱스
CREATE INDEX IF NOT EXISTS consultations_consent_marketing_idx
  ON public.consultations (consent_marketing)
  WHERE consent_marketing = true;
