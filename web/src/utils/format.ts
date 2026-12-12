/** 时间格式化：无效值原样返回，避免界面出现 Invalid Date */
function pad(value: number): string {
  return String(value).padStart(2, '0')
}

function toDate(iso: string): Date | null {
  const date = new Date(iso)
  return Number.isNaN(date.getTime()) ? null : date
}

/** 卡片日期：YYYY-MM-DD */
export function formatDate(iso: string): string {
  const date = toDate(iso)
  if (!date) {
    return iso
  }
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

/** 详情与回收站时间：YYYY-MM-DD HH:mm */
export function formatDateTime(iso: string): string {
  const date = toDate(iso)
  if (!date) {
    return iso
  }
  return `${formatDate(iso)} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}
