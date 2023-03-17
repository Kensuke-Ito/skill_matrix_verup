package jp.co.muratec.domain.skillSetting;

import lombok.Data;

@Data
public class SkillSettingSearchDomain {
	private String departmentId;
	private String officeId;
	private String busyoId;
}
