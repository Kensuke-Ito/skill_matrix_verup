package jp.co.muratec.domain.manage.Level.APIParam;

import lombok.Data;

@Data
public class InsertLevelParamDomain {
	int modelCode;
	int levelValue;
	int workCode;
	int requestNumber;
}
