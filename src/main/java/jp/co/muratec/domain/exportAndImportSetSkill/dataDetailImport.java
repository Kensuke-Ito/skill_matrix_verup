package jp.co.muratec.domain.exportAndImportSetSkill;

import lombok.Data;

@Data
public class dataDetailImport {
	private String sheetName;
	private String lcName;
	private String clsName;
	private String mdlName;
	private String init;
	private String tgt;
	private String rst;
	private String trng;
	private String vrTrng;
	private String skillCode;
}
