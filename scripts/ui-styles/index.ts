import type { DesignDraft } from './types'
import { highContrastDrafts } from './high-contrast'
import { holographicDrafts } from './holographic'
import { industrialDrafts } from './industrial'
import { magazineDrafts } from './magazine'
import { minimalSkeuomorphismDrafts } from './minimal-skeuomorphism'
import { monoDrafts } from './mono'
import { organicDrafts } from './organic'
import { pixelDrafts } from './pixel'
import { quietDrafts } from './quiet'
import { retroFuturismDrafts } from './retro-futurism'
import { signalDrafts } from './signal'
import { softDreamDrafts } from './soft-dream'
import { vaporwaveDrafts } from './vaporwave'

/** 汇总所有风格的条目草稿，导入脚本按此顺序写入 */
export function styleDrafts(): DesignDraft[] {
  return [
    ...retroFuturismDrafts(),
    ...monoDrafts(),
    ...minimalSkeuomorphismDrafts(),
    ...softDreamDrafts(),
    ...vaporwaveDrafts(),
    ...signalDrafts(),
    ...pixelDrafts(),
    ...organicDrafts(),
    ...magazineDrafts(),
    ...industrialDrafts(),
    ...quietDrafts(),
    ...highContrastDrafts(),
    ...holographicDrafts()
  ]
}
