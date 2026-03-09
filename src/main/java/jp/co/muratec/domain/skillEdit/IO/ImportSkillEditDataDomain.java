package jp.co.muratec.domain.skillEdit.IO;

import lombok.Data;

@Data
public class ImportSkillEditDataDomain {
	String sklCd;

	String init;
	String tgt;
	String rst;
	String trng;
	String vrTrng;
	String skillRequired;
	
	public ImportSkillEditDataDomain(String _sklCd,String _skillRequired, String _init, String _tgt, String _rst, String _trng, String _vrTrng){
		sklCd = _sklCd;
		skillRequired = _skillRequired;
		init = _init;
		tgt = _tgt;
		rst = _rst;
		trng = _trng;
		vrTrng = _vrTrng;
	}
}
