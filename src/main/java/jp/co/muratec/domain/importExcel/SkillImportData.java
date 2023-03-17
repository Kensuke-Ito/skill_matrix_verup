package jp.co.muratec.domain.importExcel;

import java.util.List;

import lombok.Data;
@Data
public class SkillImportData {
	private SkillRegisterExcelData skill;
	private List<ManualExcelData> manualLists;
	private List<SkillTargetBusyoExcelData> busyoLists;
}
