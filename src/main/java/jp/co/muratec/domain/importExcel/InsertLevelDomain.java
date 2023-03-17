package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class InsertLevelDomain {
	private int levelSeqNo;
	private Long modelCode;
	private int levelValue;
	private Long workCode;
	private int requestNumber;
	private int actionFlag;
	private Boolean flagError = false;
}
