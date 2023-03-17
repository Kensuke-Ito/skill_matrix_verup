package jp.co.muratec.domain.skillEval.DBRecord;

import lombok.Data;

/**
 * 期初と現在のスキル達成件数(実績)を格納？
 */
@Data
public class CsgvScoreDomain {
	String syain;
	int year;
	int mdlCd;
	int wrkCd;
	int beginScore;
    /** 現在実績数 */
	int nowScore;
}
