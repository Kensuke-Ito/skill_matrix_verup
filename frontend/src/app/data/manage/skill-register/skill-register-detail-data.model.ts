export class SkillRegisterDetailData {
	/** スキルコード */
	sklCd: string;

	/** LC */
	lc: string;
	/** 分類 */
	cls: string;
	/** 機種 */
	model: string;
	/** 作業 */
	work: string;
	/** 部位 */
	parts: string;

	//日本語
	skillNameJA: string;
	skillDetailJA: string;
	//英語
	skillNameEN: string;
	skillDetailEN: string;
	//簡体
	skillNameZH: string;
	skillDetailZH: string;
	///繁体
	skillNameZW: string;
	skillDetailZW: string;

	//スキル反映日
	dayEnable: string | Date;

	odr: string;

	/** フラグ */
	busyoNm:string;

	requiredFlg: number;
	
}