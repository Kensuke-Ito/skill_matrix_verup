package jp.co.muratec.domain.skillEdit.APIResult;

import lombok.Data;

@Data
public class LevelInfoDomain {
	int beginLv;
	int nowLv;
	
	String requireWrk;
	int requireCnt;
	
}
