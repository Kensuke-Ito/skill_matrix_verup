export class SkillInputSaveRequest {
	targetUserId: string;
	year: number;
	lang: string;
	/** 評価者画面からのPostの場合はtrue、被評価者画面からのPostの場合はfalse */
	byEvaluator: boolean;

	/**
	 * リクエスト処理を行うために押下したボタン
	 *  0:保存,
	 * 	1:申請,
	 * 	2:承認,
	 * 	3:返却,
	 * 	4:評価者変更
	 * */
	reqType: number;

	/** 申請時・評価者変更時の変更先評価者 */
	newEvaluator: string;
	skillDataList: SkillInputSaveSkillList[];

	lccd: number;
	clscd: number;
	mdlcd: number;
}

export class SkillInputSaveSkillList {
	skillCode: number;
	INIT: number;
	TGT: number;
	RST: number;
	TRNG: number;
	VRTRNG: number;
}
