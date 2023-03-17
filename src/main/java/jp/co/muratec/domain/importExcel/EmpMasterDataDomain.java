package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class EmpMasterDataDomain {
	private String employeeSeqno;
	private String busyoNoA;
	private String busyoNoB;
	private String employeeCode;
	private String employeeName;
	private String actionFlag;
}
