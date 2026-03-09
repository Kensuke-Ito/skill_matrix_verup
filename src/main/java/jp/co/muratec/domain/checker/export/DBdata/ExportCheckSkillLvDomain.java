package jp.co.muratec.domain.checker.export.DBdata;

import lombok.Data;
import lombok.EqualsAndHashCode;

/**
 * DB陷ｿ髢��ｽｾ蜉ｱ繝ｧ郢晢ｽｼ郢ｧ�ｽｿ+郢晢ｽｬ郢晏生ﾎ�
 * (郢晢ｽｬ郢晏生ﾎ晉ｸｺ�ｽｯjava陋幢ｽｴ邵ｺ�ｽｧ陜謎ｹ晢ｽ∫ｹｧ�ｿｽ)
 */
@Data
@EqualsAndHashCode(callSuper=true)
public class ExportCheckSkillLvDomain extends ExportDomain {
	public String USRID;
	public String USRNM;
	public String LCCD;
	public String LCNM;
	public String CLSCD;
	public String CLSNM;
	public String MDLCD;
	public String MDLNM;
	public String WRKCD;
	public String WRKNM;
	public String PTCD;
	public String PTNM;
	public String SKLCD;
	public String SKLNM;
	public String SKLDTL;
	public String YEAR;
	/** 邵ｺ譏ｴ�ｿｽ�ｽｮ郢ｧ�ｽｹ郢ｧ�ｽｭ郢晢ｽｫ邵ｺ�ｽｮ髫補或�ｽｻ�ｽｶ郢ｧ蟶晢ｼ�隰瑚�鯉ｼ�邵ｺ�ｽｦ邵ｺ�ｿｽ郢ｧ荵敖ｰ�ｿｽ�ｽｼ�ｿｽ
	 *  (郢晢ｿｽ郢晢ｽｼ郢ｧ�ｽｿ陷�ｽｦ騾��ｿｽ隴弱ｅ竊鍋ｸｲ謔溽ｲ矩坎莠･�ｿｽ�ｽ､=鬩慕夢�ｿｽ陜会ｽｻ�ｽｶ隰ｨ�ｽｰ邵ｲ髦ｪ竊堤ｸｺ蜉ｱ窶ｻ隰�ｽｱ邵ｺ�ｿｽ)
	 * @return 鬩慕夢�ｿｽ蜈茨ｽｸ�ｿｽ=1, 隴幢ｽｪ鬩慕夢�ｿｽ�ｿｽ=0
	*/
	public Integer HASSKL;
	public String DYTGT;
	public String DYRST;
	public String DYTRNG;
	public String DYVRTRNG;
	public int level;
	public String departmentName;
	public String officeName;
	public String busyoNameA;
	public String busyoNameB;
	/**
	 * 陷ｷ�ｿｽ郢晢ｽ｡郢晢ｽｳ郢昜ｻ呻ｽ､逕ｻ辟夂ｹｧ蛛ｵ縺咲ｹ晢ｽｳ郢晄ｧｫ邇�陋ｻ�ｿｽ郢ｧ鄙ｫ�ｿｽ�ｽｮ隴�ｿｽ陝�諤懶ｿｽ蜉ｱ竊堤ｸｺ蜉ｱ窶ｻ驍ｨ莉咏ｲ狗ｸｺ蜉ｱ竏ｪ邵ｺ蜷ｶ�ｿｽ�ｿｽ
	 * @return 郢ｧ�ｽｫ郢晢ｽｳ郢晄ｧｫ邇�陋ｻ�ｿｽ郢ｧ鄙ｫ�ｿｽ�ｽｮ隴�ｿｽ陝�諤懶ｿｽ�ｿｽ
	 */
	public String toCSV(){
		return _toCSV(
				USRID, 
				USRNM, 
				LCCD, 
				LCNM, 
				CLSCD, 
				CLSNM, 
				MDLCD, 
				MDLNM, 
				String.valueOf(level), 
				YEAR,
				WRKCD, 
				WRKNM, 
				SKLCD, 
				SKLNM, 
				SKLDTL, 
                String.valueOf(HASSKL),
				DYTGT, 
				DYRST,
				DYTRNG,
				DYVRTRNG,
				departmentName,
				officeName,
				busyoNameA,
				busyoNameB
			);
	}
}
