package jp.co.muratec.domain.skillEdit.APIResult;

import lombok.Data;

//蛟倶ｺｺ繧ｹ繧ｭ繝ｫ蜈･蜉帙ョ繝ｼ繧ｿ
@Data
public class SkillEditDataDomain {

	public int sklCd;
	
	public String wrkNm;
	public String ptNm;
	public String sklNm;
	public String sklDtl;

	public int init; //譛溷��
	public int tgt; //逶ｮ讓�
	public int rst; //螳溽ｸｾ
	public int trng; //繝医Ξ繝ｼ繝九Φ繧ｰ

	public String mnlCnt; //繝槭ル繝･繧｢繝ｫ莉ｶ謨ｰ
	
	public int requiredFlg;
	
}
