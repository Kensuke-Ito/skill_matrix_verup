package jp.co.muratec.domain.manage.PartnerEmployee.APIResult;

import lombok.Data;

@Data
public class PartnerEmployeeListDomain {
	String busyoNoA;
	String busyoNameA;
	String busyoNoB;
	String busyoNameB;

	String employeeCode;
	String employeeName;
	
	String dayUpdate;
	String userUpdate;
}
