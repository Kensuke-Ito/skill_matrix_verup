package jp.co.muratec.domain.manage.Skill.APIResult;
import lombok.Data;

@Data
public class SkillDetailDomain {
	int odr;
    String dyEnable;
    String sklNmJa;
    String sklDtlJa;
    String sklNmEn;
    String sklDtlEn;
    String sklNmZh;
    String sklDtlZh;
    String sklNmZw;
    String sklDtlZw;
    int sklCd;
    int requiredFlg;
}
