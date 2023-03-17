package jp.co.muratec.domain.dialogs.EvaledUser.APIResult;

import lombok.Data;

@Data
public class EvaledUserResultDomain {
	String busyoName;
	String employeeCode;
	String employeeName;
	int employeeKind;
	String evaluatorName;
	String updateDate;
	String statusName;
	
	String lcName;
	String className;
	String modelName;
}
