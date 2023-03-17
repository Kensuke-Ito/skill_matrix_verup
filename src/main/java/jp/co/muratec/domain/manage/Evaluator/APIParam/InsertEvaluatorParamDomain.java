package jp.co.muratec.domain.manage.Evaluator.APIParam;

import lombok.Data;

@Data
public class InsertEvaluatorParamDomain {
	String evaluatorCode; 
	int busyoCode;
	int evaluatorOrder;
}
