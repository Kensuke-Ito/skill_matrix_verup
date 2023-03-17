package jp.co.muratec.domain.skillSetting;

import java.util.List;

import jp.co.muratec.domain.options.APIResult.OptionsList2Domain;
import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import lombok.Data;

@Data
public class SkillSettingOptions {
	private List<OptionsListDomain> departmentList;
	private List<OptionsList2Domain> officeList;
	private List<OptionsList2Domain> busyoList;
	private SkillSettingDomain busyos;
}
