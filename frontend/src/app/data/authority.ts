/** 権限一覧  0:なし 1:閲覧のみ 2:登録/更新可 */
export class Authority {

	//個人スキル入力(トップページ) 画面自体の権限
	authTopPage: number;

	/** 個人スキル入力(自身)*/
	authEditSkillMyself: number;
	/** 個人スキル入力(他者) */
	authEditSkillOthers: number;
	/** Excel出力 */
	authEditSkillExport: number;
	/** Excelアップロード(インポート) */
	authEditSkillImport: number;

	/** 目標設定確認 */
	authCheckTarget: number;
	/** スキルレベル確認 */
	authCheckSkillLevel: number;


	/** マスタ管理画面全体の権限 */
	authManage: number;
	/** スキル登録 */
	authManageSkill: number;
	/** レベル管理 */
	authManageLevel: number;
	/** 評価者マスタ */
	authManageEval: number;
	/** 社員マスタ */
	authManageSyain: number;
	/** 社員マスタ(協力会社) */
	authManagePartner: number;
	/** 拠点部署マスタ */
	authManageLocation: number;
	/** カラムマスタ */
	authManageColumn: number;

	
	authSkillSetting : number;

	
	authExImSkill : number;

	is011? = 0;
	is012? = 0;

}

//権限ロール一覧
export class AuthRole {
	//一般権限
	CSG_WORKGUIDEKNR_001: Authority;
	//作業担当者権限
	CSG_WORKGUIDEKNR_002: Authority;
	//評価者権限
	CSG_WORKGUIDEKNR_011: Authority;
	//責任権限
	CSG_WORKGUIDEKNR_012: Authority;
	//協力会社権限
	CSG_WORKGUIDEKNR_021: Authority;
	//システム管理者権限
	CSG_WORKGUIDEKNR_091: Authority;
	//部門システム担当者権限
	CSG_WORKGUIDEKNR_092: Authority;

}
