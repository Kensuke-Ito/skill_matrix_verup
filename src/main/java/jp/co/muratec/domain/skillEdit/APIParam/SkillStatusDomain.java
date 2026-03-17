package jp.co.muratec.domain.skillEdit.APIParam;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class SkillStatusDomain {
	int skillCode;
	int INIT;
	int TGT;
	int RST;
	int TRNG;
	int VRTRNG;
}
