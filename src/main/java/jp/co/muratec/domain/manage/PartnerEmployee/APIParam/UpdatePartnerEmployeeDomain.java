package jp.co.muratec.domain.manage.PartnerEmployee.APIParam;

import lombok.Data;

@Data
public class UpdatePartnerEmployeeDomain {
	String nowEmployeeCode;
	String employeeName;
	int busyoNoA;
	Integer busyoNoB;
	String employeeCode;
}
