export const MstColumnSearchTargetCondition = {
  Default: "0",
  /** 部門 */
  Department: "1",
  /** L/C */
  LC: "2",
  /** 分類(classが予約語のため短縮) */
  Cls: "3",
  /** 機種 */
  Model: "4",
  /** 作業 */
  Work: "5",
  /** 部位 */
  Parts: "6",
  // CS事業所
  CsBusinessOffice: "7",

} ;//as const;
export  type MstColumnSearchTargetCondition = typeof MstColumnSearchTargetCondition[keyof typeof MstColumnSearchTargetCondition]; // 同名union型をクラスとして解釈させる
