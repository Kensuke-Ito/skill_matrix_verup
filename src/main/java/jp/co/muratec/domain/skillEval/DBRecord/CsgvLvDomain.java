package jp.co.muratec.domain.skillEval.DBRecord;

import lombok.Data;

/**
 * レベル認定条件を格納？
 */
@Data
public class CsgvLvDomain {
	int mdlCd;
	int wrkCd;
	int lv;
	int reqNum;
	String wrkName;
}
