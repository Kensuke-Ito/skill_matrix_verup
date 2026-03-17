package jp.co.muratec.domain.exportAndImportSetSkill;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
public class SkillStatusDomain {
	int skillCode;
	int INIT;
	int TGT;
	int RST;
	int TRNG;
	String DYTRNG;
	int VRTRNG;
	String DYVRTRNG;	
}
