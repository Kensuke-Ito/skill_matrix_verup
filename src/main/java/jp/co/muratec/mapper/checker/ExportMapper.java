package jp.co.muratec.mapper.checker;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.checker.export.DBdata.*;

@Mapper
public interface ExportMapper {

/****************************************** 逕ｻ髱｢譚｡莉ｶ繝�繝ｼ繧ｿ ******************************************/	
	List<ExportCheckSkillLvDomain> getExportData_CheckSkillLv(
		@Param("departmentCode") String departmentCode, //驛ｨ髢�
		@Param("officeId") String officeId, //莠区･ｭ謇�
		@Param("busyoNo") String busyoNo,
		@Param("targetUsrid") String targetUsrid,
		@Param("targetUsrnm") String targetUsrnm,
		
		@Param("classCode") String classCode,
		@Param("lcCode") String lcCode,
		@Param("modelCode") String modelCode,

		@Param("lang") String lang,
		@Param("year") String year
		
	);

	List<LvMstDomain> getLvMst();



/****************************************** 繝槭せ繧ｿ繝�繝ｼ繧ｿ ******************************************/	


	List<SyainMstDomain> getSyainMst();
	List<BusyoMstDomain> getBusyoMst(@Param("lang") String lang);
	List<ModelMstDomain> getModelMst(@Param("lang") String lang);
	List<SkillMstDomain> getSkillMst(@Param("lang") String lang);
	


}
