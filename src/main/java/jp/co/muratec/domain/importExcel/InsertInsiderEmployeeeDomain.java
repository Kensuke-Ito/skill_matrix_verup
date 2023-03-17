package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class InsertInsiderEmployeeeDomain {
	private int employeeSeqno;
	private String employeeCode;
	private Long busyoNoA;
	private Long busyoNoB;
	private int actionFlag;
	private Boolean flagError = false;
	
}
