package jp.co.muratec.domain.exportExcelMaster;

import java.util.List;

import jp.co.muratec.domain.dialogs.manual.ManualDataDomain;
import jp.co.muratec.domain.dialogs.skillTargetBusyo.SkillTargetBusyoDomain;
import lombok.Data;

@Data
public class SkillRegisterDataExport {
	private int skillCode;
	List<ManualDataDomain> manualLists;
	List<SkillTargetBusyoDomain> busyoLists;
	
}
