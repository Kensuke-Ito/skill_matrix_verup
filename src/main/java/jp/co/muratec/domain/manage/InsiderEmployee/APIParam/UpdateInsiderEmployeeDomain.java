package jp.co.muratec.domain.manage.InsiderEmployee.APIParam;

import lombok.Data;

@Data
public class UpdateInsiderEmployeeDomain {
	int employeeSeqno;

	String employeeCode;
	Integer busyoNoA;
	Integer busyoNoB;
}
