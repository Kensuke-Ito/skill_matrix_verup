package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class EvalMasterDataImport {
	private String evaluatorSeqno;
	private String evaluatorCode;
	private String evaluatorName;
	private String bushoName;
	private String evaluatorOrder;
	private String actionFlag;
}
