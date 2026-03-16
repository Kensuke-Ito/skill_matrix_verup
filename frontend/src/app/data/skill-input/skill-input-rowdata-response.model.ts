export class SkillInputRowdataResponse {
	/** スキルコード */
	sklCd: number;
	/** 機種コード */
	mdlCd: number;

	/** 期初レベル */
	lvBefore: number;
	/** 現在レベル */
	lvNow: number;
	/** 必要作業数 */
	requireCnt: number;
	/** 必要作業名 */
	requireWrk: string;

	/** L/C名 */
	lcNm: string;
	/** 分類名  */
	clsNm: string;
	/** 機種名 */
	mdlNm: string;
	/** 作業名 */
	wrkNm: string;
	/** 部位名 */
	ptNm: string;
	/** 項目名 */
	sklNm: string;
	/** 詳細 */
	sklDtl: string;

	/** 期初 */
	init: number;
	/** 目標 */
	tgt: number;
	/** 実績 */
	rst: number;

	/** マニュアル */
	mnlCnt: string;
	/** トレーニング */
	trng: number;
	/** VRトレーニング */
	vrTrng: number;

	requiredFlg: number;
}
