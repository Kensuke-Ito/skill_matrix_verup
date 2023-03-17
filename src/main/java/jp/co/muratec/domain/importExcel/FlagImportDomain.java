package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class FlagImportDomain {
	private Long sklCd;
	private Long id;
	private Long busyoCode;
	private int actionFlag;
	private Boolean regisFlag = true;
}
