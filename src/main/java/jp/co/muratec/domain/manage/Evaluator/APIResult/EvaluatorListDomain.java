package jp.co.muratec.domain.manage.Evaluator.APIResult;

import lombok.Data;

@Data
public class EvaluatorListDomain {
	int evaluatorSeqno;

	int busyoCode;
	String bushoName;
	String evaluatorCode;
	String evaluatorName;
	int evaluatorOrder;
	
	String updateDate;
	String UpdaterName;
}
