package jp.co.muratec.domain.checker.CheckTarget.APIResult;

import lombok.Data;

@Data
public class CheckTargetResultDomain {
	String employeeNo;
	String employeeName;
	String evaluatorName;
	String className;
	String modelName;
	String workName;
	String partsName;
	String skillName;
	String skillDetail;
	int targetAchieved;
	String departmentName;
	String officeName;
	String busyoNameA;
	String busyoNameB;
	String lcName;
}
