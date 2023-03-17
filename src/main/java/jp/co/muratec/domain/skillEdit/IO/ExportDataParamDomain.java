package jp.co.muratec.domain.skillEdit.IO;

import lombok.Data;

@Data
public class ExportDataParamDomain {
	String targetUserId;
	int year;
	int LCCD;
	int CLSCD; 
	int MDLCD;

	String lang;
}
