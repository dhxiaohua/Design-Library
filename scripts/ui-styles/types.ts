import type { CategoryKind, DesignFiles } from '../../shared/types'

/**
 * 待录入的条目草稿。
 * id 固定且确定，保证脚本可幂等重跑、预览可直链访问。
 */
export interface DesignDraft {
  id: string
  name: string
  description: string
  category: CategoryKind
  subCategoryId: string | null
  tags: string[]
  files: DesignFiles
}

/** 按用途划分的子分类种子，脚本按 id 幂等创建 */
export interface SubCategorySeed {
  id: string
  category: CategoryKind
  name: string
}

/**
 * 套件条目的 id 前缀：脚本据此识别并清理自己写入的旧条目。
 * 用 id 前缀而非标签，标签保持干净、不会在卡片上显示内部标记。
 */
export const KIT_ID_PREFIX = 'ui_'

/**
 * 子分类体系按「用途」划分，而非按风格划分：
 * 风格维度由标签承载（style-*），子分类回答「这个组件拿来做什么」。
 */
export const SUBCATEGORIES: SubCategorySeed[] = [
  { id: 'sc_p_landing', category: 'page', name: '落地页' },
  { id: 'sc_p_content', category: 'page', name: '内容页' },
  { id: 'sc_p_app', category: 'page', name: '应用界面' },
  { id: 'sc_p_form', category: 'page', name: '表单页' },
  { id: 'sc_p_catalog', category: 'page', name: '目录页' },
  { id: 'sc_p_showcase', category: 'page', name: '展示页' },
  { id: 'sc_p_pricing', category: 'page', name: '定价页' },
  { id: 'sc_c_display', category: 'card', name: '展示卡' },
  { id: 'sc_c_data', category: 'card', name: '数据卡' },
  { id: 'sc_c_action', category: 'card', name: '操作卡' },
  { id: 'sc_c_member', category: 'card', name: '会员卡' },
  { id: 'sc_b_primary', category: 'button', name: '主按钮组' },
  { id: 'sc_b_icon', category: 'button', name: '图标按钮' },
  { id: 'sc_b_control', category: 'button', name: '控制器件' }
]
