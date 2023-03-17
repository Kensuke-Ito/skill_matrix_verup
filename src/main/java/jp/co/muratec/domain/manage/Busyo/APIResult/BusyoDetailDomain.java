package jp.co.muratec.domain.manage.Busyo.APIResult;

import lombok.Data;

@Data
public class BusyoDetailDomain {
	String busyoNo;
	String departmentCode;
	String officeId;
	String nameJa;
	String nameEn;
	String nameZh;
	String nameZw;
	int odr;
}
