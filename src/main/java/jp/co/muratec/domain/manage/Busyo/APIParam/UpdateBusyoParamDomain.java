package jp.co.muratec.domain.manage.Busyo.APIParam;

import lombok.Data;

@Data
public class UpdateBusyoParamDomain {
	int busyoNo;

	String departmentCode;
	String officeId;
	Integer odr;
	String nameJa;
	String nameEn;
	String nameZh;
	String nameZw;
}
