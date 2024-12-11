package jp.co.muratec.domain.manage.InsiderEmployee.APIResult;

import lombok.Data;

@Data
public class InsiderEmployeeListDomain {
	int employeeSeqno;
	String departmentName;
	int busyoNoA;
	String busyoNameA;
	Integer busyoNoB;
	String busyoNameB;
	String employeeCode;
	String employeeName;
	String mailAddress;
	String dayUpdate;
	String userUpdate;
	int officeId;
	String officeName;
}
