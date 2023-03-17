package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class InsertBusyoDomain {
	private Long busyoNo;
	private String departmentCode;
	private String officeId;
	private Integer odr;
	private String nameJa;
	private String nameEn;
	private String nameZh;
	private String nameZw;
	private int actionFlag;
	private Boolean flagError = false;
}
