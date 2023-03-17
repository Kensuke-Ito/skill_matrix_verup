package jp.co.muratec.domain.manage.Skill.APIParam;

import java.util.List;

import jp.co.muratec.domain.dialogs.manual.ManualDataDomain;
import lombok.Data;

@Data
public class UpdateSkillParamDomain {
	int skillCode;
	int lcCode;
	int classCode;
	int modelCode;
	int workCode;
	int partsCode;
	String name_ja;
	String detail_ja;
	String name_en;
	String detail_en;
	String name_zh;
	String detail_zh;
	String name_zw;
	String detail_zw;
	Integer odr;
	String dayEnable; //YYYYMMDD
	int requiredFlg;
	List<ManualDataDomain> registerManual;
	List<ManualDataDomain> removeManual;
}
