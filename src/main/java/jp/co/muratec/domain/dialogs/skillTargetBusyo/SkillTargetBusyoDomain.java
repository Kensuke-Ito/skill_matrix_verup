package jp.co.muratec.domain.dialogs.skillTargetBusyo;

import lombok.Data;

@Data
public class SkillTargetBusyoDomain{

	int DepartmentCode;
	String DepartmentName;

	int OfficeId;
	String OfficeName;

	int BusyoCode;
	String BusyoName;


	/**
	 * 対象として選択されているか？
	 * 1:選択済, 0:未選択
	 */
	int IsSelected;

	int Odr;
}
