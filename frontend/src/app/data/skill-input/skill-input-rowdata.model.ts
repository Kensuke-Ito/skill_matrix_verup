export class SkillInputRow {
	/** ID */
	id: string;
	/** スキルコード */
	skillCode: number;
	/** 機種コード */
	modelCode: number;

	/** 期初レベル */
	levelBefore: number;
	/** 現在レベル */
	levelNow: number;
	/** 必要作業数 */
	requireCount: number;
	/** 必要作業名 */
	requireWorkName: string;

	/** L/C名 */
	lcName: string;
	/** 分類名  */
	className: string;
	/** 機種名 */
	modelName: string;
	/** 作業名 */
	workName: string;
	/** 部位名 */
	ptName: string;
	/** 項目名 */
	skillName: string;
	/** 詳細 */
	skillDetail: string;
	
	requiredFlg: number;
	/** 期初 */
	init: boolean;
	/** 目標 */
	target: boolean;
	/** 実績 */
	result: boolean;

	/** 期初(編集前) */
	initBase: boolean;
	/** 目標(編集前) */
	targetBase: boolean;
	/** 実績(編集前) */
	resultBase: boolean;

	/** 期初チェックボックスは編集可能か */
	initActive: boolean;
	/** 目標チェックボックスは編集可能か */
	targetActive: boolean;
	/** 実績チェックボックスは編集可能か */
	resultActive: boolean;

	/** トレーニング */
	training: boolean;
	/** トレーニング(編集前) */
	trainingBase: boolean;
	/** トレーニングは編集可能か */
	trainingActive: boolean;

	/** VRトレーニング */
	vrTraining: boolean;
	/** VRトレーニング(編集前) */
	vrTrainingBase: boolean;
	/** VRトレーニングは編集可能か */
	vrTrainingActive: boolean;

	/** マニュアル */
	manual: string;
}
