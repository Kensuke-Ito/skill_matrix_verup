package jp.co.muratec.domain.checker.CheckSkillLv.DBRecord;

import lombok.Data;

@Data
public class CheckSkillLvRawDomain {
	String employeeNo;
	String employeeName;
	String className;
	int modelCode;
	String modelName;
	String departmentName;
	String officeName;
	String busyoNameA;
	String busyoNameB;
	String lcName;
	String year;
}