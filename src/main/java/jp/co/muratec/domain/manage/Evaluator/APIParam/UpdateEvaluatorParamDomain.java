package jp.co.muratec.domain.manage.Evaluator.APIParam;

import lombok.Data;

@Data
public class UpdateEvaluatorParamDomain {
	int evaluatorSeqno;

	String evaluatorCode;
	int busyoCode;
	int evaluatorOrder;
}


