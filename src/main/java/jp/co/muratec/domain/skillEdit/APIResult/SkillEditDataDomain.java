package jp.co.muratec.domain.skillEdit.APIResult;

import lombok.Data;

//個人スキル入力データ
@Data
public class SkillEditDataDomain {

	public int sklCd;
	
	public String wrkNm;
	public String ptNm;
	public String sklNm;
	public String sklDtl;

	public int init; //期初
	public int tgt; //目標
	public int rst; //実績
	public int trng; //トレーニング
	public int vrTrng; //VRトレーニング

	public String mnlCnt; //マニュアル件数
	
	public int requiredFlg;
	
}
