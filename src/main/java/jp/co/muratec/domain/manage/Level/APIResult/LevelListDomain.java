package jp.co.muratec.domain.manage.Level.APIResult;

import lombok.Data;

@Data
public class LevelListDomain {
	String modelName;
	String workName;
	int levelValue;
	int requestNumber;
	String updateDay;
	String updateUserName;
	int modelCode;
	int workCode;
	int levelSeqNo;
}
