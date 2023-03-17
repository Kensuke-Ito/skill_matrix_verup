package jp.co.muratec.domain.manage.Level.APIParam;

import lombok.Data;

@Data
public class UpdateLevelParamDomain {
	int modelCode;
	int levelValue;
	int workCode;
	int requestNumber;
	int levelSeqNo;
}
