package jp.co.muratec.domain.checker.CheckSkillLv.APIResult;

import lombok.Data;

@Data
public class CheckSkillLvResultDomain {
	String employeeNo;
	String employeeName;
	String className;
	String modelName;
	int level;
	String departmentName;
	String officeName;
	String busyoNameA;
	String busyoNameB;
	String lcName;
	String year;

	public CheckSkillLvResultDomain(
		String _employeeNo,
		String _employeeName,
		String _className,
		String _modelName,
		int _level,
		String _departmentName,
		String _officeName,
		String _busyoNameA,
		String _busyoNameB,
		String _lcName,
		String _year
	){
		employeeNo = _employeeNo;
		employeeName = _employeeName;
		className = _className;
		modelName = _modelName;
		level = _level;
		departmentName = _departmentName;
		officeName = _officeName;
		busyoNameA = _busyoNameA;
		busyoNameB = _busyoNameB;
		lcName = _lcName;
		year = _year;
	}

}
