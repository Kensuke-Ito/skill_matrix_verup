package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class BusyoMasterDataDomain {
	private String busyoNo;
	private String odr;
	private String departmentName;
	private String officeName;
	private String nameJa;
	private String nameEn;
	private String nameZh;
	private String nameZw;
	private String actionFlag;
}
