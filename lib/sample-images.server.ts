import fs from 'node:fs'
import path from 'node:path'

/**
 * public/ 안에 예시 이미지가 실제로 있는지. 서버에서만 부릅니다.
 *
 * 파일을 넣으면 코드를 고치지 않아도 자리표시 박스가 이미지로 바뀝니다.
 */
export function sampleImageExists(src: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), 'public', src.replace(/^\//, '')))
  } catch {
    return false
  }
}
