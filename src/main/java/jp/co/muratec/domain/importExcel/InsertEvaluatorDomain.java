package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class InsertEvaluatorDomain {
	private int evaluatorSeqno;

	private Long busyoCode;
	//private String bushoName;
	private String evaluatorCode;
	//private String evaluatorName;
	private int evaluatorOrder;
	
	//private String updateDate;
	//private String UpdaterName;
	private int actionFlag;
	private Boolean flagError = false;
}
