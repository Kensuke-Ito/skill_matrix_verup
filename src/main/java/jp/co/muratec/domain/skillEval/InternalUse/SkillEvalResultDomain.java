package jp.co.muratec.domain.skillEval.InternalUse;

import java.util.ArrayList;
import java.util.List;

import lombok.Data;

/**
 * スキルレベルの計算結果を格納？
 */
@Data
public class SkillEvalResultDomain {

	String syain;
	Integer year;
	int modelCode;
	
	int beginLv;
	int nowLv;
	
	List<SkillEvalLeftWorks> nowSkillEvalLeftWorksList;
	
	public SkillEvalResultDomain(String iSyain,int iYear,int iModelCode) {
		syain = iSyain;
		year = iYear;
		modelCode = iModelCode;
		nowSkillEvalLeftWorksList = new ArrayList<>();
	}


    //List<this>::distinct()の内部実装修正用override(2メソッド)
    //本当は@EqualsAndHashCodeを使うが、今回の大野コードとかみ合わないので手動実装
    @Override
    public boolean equals(Object obj) {
        if (obj == null) {
            return false;
        }
        if (obj instanceof SkillEvalResultDomain) {
            SkillEvalResultDomain p = (SkillEvalResultDomain) obj;
            return p.syain.equals(this.syain) && p.year.equals(this.year) && p.modelCode == this.modelCode;
        }
        return false;
    }
    @Override
    public int hashCode() {
        return (this.syain + this.year + this.modelCode).hashCode();
    }
	
		
}
