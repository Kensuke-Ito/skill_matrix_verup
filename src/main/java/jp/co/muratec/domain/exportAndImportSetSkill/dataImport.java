package jp.co.muratec.domain.exportAndImportSetSkill;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import lombok.Data;

@Data
public class dataImport {
	private String syain;
	private String fileName;
	private List<List<dataDetailImport>> detail;
}
