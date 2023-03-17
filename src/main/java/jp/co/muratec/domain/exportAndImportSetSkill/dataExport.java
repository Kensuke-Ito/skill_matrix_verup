package jp.co.muratec.domain.exportAndImportSetSkill;

import java.util.List;

import lombok.Data;

@Data
public class dataExport {
	employeeInfoExport emplInfo;
	List<getDetailDataExport> dataDetailList;
}
