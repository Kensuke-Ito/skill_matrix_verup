package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class LvMasterDataImport {
	private String levelSeqNo;
	private String modelName;
	private String workName;
	private String level;
	private String requestNumber;
	private String actionFlag;
}
