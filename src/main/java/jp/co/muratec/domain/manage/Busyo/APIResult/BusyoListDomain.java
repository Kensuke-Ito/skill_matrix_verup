package jp.co.muratec.domain.manage.Busyo.APIResult;

import lombok.Data;

@Data
public class BusyoListDomain {
	int busyoOdr;

	String departmentCode;
	String departmentName;
	int busyoNo;
	String busyoName;
	String officeId;
	String officeName;

	String updateDate;
	String updateUser;
	
	String nameJa;
	String nameEn;
	String nameZh;
	String nameZw;
	
}
