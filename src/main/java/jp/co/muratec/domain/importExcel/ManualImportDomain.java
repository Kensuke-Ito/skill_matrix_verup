package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class ManualImportDomain {
	private Long sklCd;
	private Long manualSeq;
	private String manualName;
	private String manualUrl;
	private String lang;
	private int actionFlag;
	private Boolean RegisFlag = true;
	private Boolean UpdateFlag = true;
}
