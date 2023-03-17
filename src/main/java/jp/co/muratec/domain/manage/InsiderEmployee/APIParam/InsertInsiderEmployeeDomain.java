package jp.co.muratec.domain.manage.InsiderEmployee.APIParam;

import lombok.Data;

@Data
public class InsertInsiderEmployeeDomain {
	String employeeCode;
	int busyoNoA;
	Integer busyoNoB;
}
