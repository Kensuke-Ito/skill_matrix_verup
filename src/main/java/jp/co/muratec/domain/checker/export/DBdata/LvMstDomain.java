package jp.co.muratec.domain.checker.export.DBdata;

import lombok.Data;

@Data
public class LvMstDomain{
	public String MDLCD;
	public String WRKCD;
	public int LV;
	public int REQNUM;

	
	public LvMstDomain(){}
	
	public LvMstDomain(String _MDLCD, String _WRKCD){
		this.MDLCD = _MDLCD;
		this.WRKCD = _WRKCD;
	}
	
	public LvMstDomain(String _MDLCD, String _WRKCD, int _LV){
		this.MDLCD = _MDLCD;
		this.WRKCD = _WRKCD;
		this.LV = _LV;
	}


		
	public LvMstDomain(String _MDLCD){
		this.MDLCD = _MDLCD;
	}
	
	public LvMstDomain(String _MDLCD, int _LV){
		this.MDLCD = _MDLCD;
		this.LV = _LV;
	}

}
