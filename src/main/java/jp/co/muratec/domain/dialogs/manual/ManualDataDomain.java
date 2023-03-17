package jp.co.muratec.domain.dialogs.manual;

import lombok.Data;

@Data
public class ManualDataDomain {
	/**
	 * 騾｣逡ｪ
	 */
	int No;
	/**
	 * 繝輔ぃ繧､繝ｫ邂｡逅�逡ｪ蜿ｷ
	 */
	Long manualSeq;
	
	
	//String FileName;
	String manualName;
	String manualUrl;
	String Dyset;
	String lang;
}
