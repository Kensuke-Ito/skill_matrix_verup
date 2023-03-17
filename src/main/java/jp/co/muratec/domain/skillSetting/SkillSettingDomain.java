package jp.co.muratec.domain.skillSetting;

import lombok.Data;

@Data
public class SkillSettingDomain {
	private Long busyoNo;
	private String busyoMei;
	private Boolean manual;
	private Boolean automatic;
	private String exDate;
	private int isEdit;
	private Integer currentPeriod;
	private String bumon;
	private String jigyosyoNo;
}
