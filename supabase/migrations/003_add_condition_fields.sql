-- 히어로 조건 입력(성별·출생연도·월 납입·납입기간·연금 개시 나이)을 담을 컬럼.
--
-- ⚠️ 운영 DB 에 적용하기 전에 002_add_consent_fields.sql 을 먼저 실행하세요.
--
-- 전부 nullable 입니다. 상속 종신처럼 조건을 안 받는 신청은 null 로 들어갑니다.
-- 기존 데이터·컬럼은 그대로 유지됩니다 (ADD COLUMN IF NOT EXISTS).
--
-- 이 컬럼이 없어도 접수는 막히지 않습니다. API 가 기본 컬럼으로 재시도하고,
-- 조건 값은 message 컬럼에도 같이 적혀 있어 내용이 사라지지 않습니다.
-- 적용한 뒤부터 전용 컬럼에 따로 쌓입니다.

ALTER TABLE public.consultations
  ADD COLUMN IF NOT EXISTS gender        text,
  ADD COLUMN IF NOT EXISTS birth_year    text,
  ADD COLUMN IF NOT EXISTS age_band      text,
  ADD COLUMN IF NOT EXISTS premium_band  text,
  ADD COLUMN IF NOT EXISTS pay_years     text,
  ADD COLUMN IF NOT EXISTS start_age     text;

COMMENT ON COLUMN public.consultations.gender       IS '남자 | 여자';
COMMENT ON COLUMN public.consultations.birth_year   IS '출생연도 네 자리 (1단계 연금 조건)';
COMMENT ON COLUMN public.consultations.age_band     IS '연령대 (2단계 선택 정보)';
COMMENT ON COLUMN public.consultations.premium_band IS '희망 월 납입액';
COMMENT ON COLUMN public.consultations.pay_years    IS '납입기간 (5·7·10·12·15·20년)';
COMMENT ON COLUMN public.consultations.start_age    IS '연금 개시 희망 나이 (60~75세)';

-- 상속 종신 조건 (2026-12-17 추가)
-- 종신은 보험나이로 보험료가 갈려서 생년월일을 받습니다.
ALTER TABLE public.consultations
  ADD COLUMN IF NOT EXISTS birth_date    text,
  ADD COLUMN IF NOT EXISTS death_benefit text;

COMMENT ON COLUMN public.consultations.birth_date    IS 'YYYY-MM-DD (상속 종신 조건)';
COMMENT ON COLUMN public.consultations.death_benefit IS '희망 사망보험금 (보기 선택 또는 직접 입력)';
