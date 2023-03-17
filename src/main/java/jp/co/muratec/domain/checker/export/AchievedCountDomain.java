package jp.co.muratec.domain.checker.export;

import lombok.Data;

/**
 * 処理途中でスキル達成数とレベルを一時的に入れる場所
 */
@Data
public class AchievedCountDomain {
	public String USRID;
	public String MDLCD;
	public String WRKCD;

	/** 達成数 */
	public long count;

	
	/** レベル(計算結果) */
	public int level;

	public AchievedCountDomain(String _USRID, String _MDLCD, String _WRKCD){
		this.USRID = _USRID;
		this.MDLCD = _MDLCD;
		this.WRKCD = _WRKCD;
	}

	public AchievedCountDomain(String _USRID, String _MDLCD, String _WRKCD, long _count){
		this.USRID = _USRID;
		this.MDLCD = _MDLCD;
		this.WRKCD = _WRKCD;
		this.count = _count;
	}

	public AchievedCountDomain(String _USRID, String _MDLCD){
		this.USRID = _USRID;
		this.MDLCD = _MDLCD;
		this.level = 0;
	}
}
