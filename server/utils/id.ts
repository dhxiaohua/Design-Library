import { randomUUID } from 'node:crypto'

/** 生成带前缀的本地 id：时间戳（36 进制）+ 随机串，创建后不变 */
export function createId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}_${randomUUID().slice(0, 8)}`
}
