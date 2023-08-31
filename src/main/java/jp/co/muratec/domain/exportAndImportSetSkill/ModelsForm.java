package jp.co.muratec.domain.exportAndImportSetSkill;

import java.util.List;

import lombok.Data;

@Data
public class ModelsForm {
	private listConditionExportData[] userModelData;
	private Long year;
	private String lang;
	private String evaluate;
	private String usrId;
}
