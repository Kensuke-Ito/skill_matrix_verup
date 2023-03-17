package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class InsertPartnerEmployeeDomain {
	private String employeeCode;
	private String employeeName;
	private Long busyoNoA;
	private Long busyoNoB;
	private int actionFlag;
	private Boolean flagError = false;
}
