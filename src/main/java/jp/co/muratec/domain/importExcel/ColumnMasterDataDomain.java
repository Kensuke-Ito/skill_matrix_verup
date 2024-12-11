package jp.co.muratec.domain.importExcel;

import lombok.Data;

@Data
public class ColumnMasterDataDomain {
	private String columnMaster;
	private String masterCode;
	private String itemName;
	private String lcName;
	private String odr;
	private String businessNo;
	private String nameJa;
	private String nameEn;
	private String nameZh;
	private String nameZw;
	private String actionFlag;
}
