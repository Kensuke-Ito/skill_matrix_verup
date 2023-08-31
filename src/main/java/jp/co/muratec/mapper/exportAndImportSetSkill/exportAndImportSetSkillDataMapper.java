package jp.co.muratec.mapper.exportAndImportSetSkill;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.exportAndImportSetSkill.EmplInfoResponse;
import jp.co.muratec.domain.exportAndImportSetSkill.ModelObj;
import jp.co.muratec.domain.exportAndImportSetSkill.ModelReponse;
import jp.co.muratec.domain.exportAndImportSetSkill.SkillStatusDomain;
import jp.co.muratec.domain.exportAndImportSetSkill.dataRow;
import jp.co.muratec.domain.exportAndImportSetSkill.employeeInfoExport;
import jp.co.muratec.domain.exportAndImportSetSkill.getDetailDataExport;
import jp.co.muratec.domain.exportAndImportSetSkill.listDataCheckImport;
import jp.co.muratec.domain.skillEdit.APIParam.RequestTypeEnum;
import jp.co.muratec.domain.exportAndImportSetSkill.MaxTermResponse;

@Mapper
public interface exportAndImportSetSkillDataMapper {
	public List<EmplInfoResponse> getEmplInfo(
			@Param("lang") String lang,
			@Param("departmentCode") String departmentCode,
			@Param("officeId") String officeId,
			@Param("busyoNo") Long busyoNo,
			@Param("lcCode") Long lcCode,
			@Param("year") String year
	);

	public MaxTermResponse getMaxTerm(
		@Param("departmentCode") String departmentCode,
		@Param("officeId") String officeId,
		@Param("busyoNo") Long busyoNo
	);

	public List<ModelReponse> getModel(
			@Param("lang") String lang,
			@Param("departmentCode") String departmentCode,
			@Param("officeId") String officeId,
			@Param("busyoNo") Long busyoNo,
			@Param("lcCode") Long lcCode,@Param("year") String year);
			
	
	public employeeInfoExport getEmplInfoExport(
			@Param("syain") String syain,
			@Param("lang") String lang
			);
	
	public List<getDetailDataExport> getDataDetail(
			@Param("syain") String syain,
			@Param("model") List<ModelObj> model,
			@Param("lang") String lang,
			@Param("year") Integer year
			);
	
	public String checkExistSyain(
			@Param("syain") String syain,
			@Param("year") Integer year
			);
	
	public String checkExistCSG02(
			@Param("sklcd") Long sklcd,
			@Param("syain") String syain,
			@Param("year") Integer year);
	

	public void register(
			@Param("_item") dataRow item,
			@Param("year") Integer year
			);
	public void update(
			@Param("_item") dataRow item,
			@Param("year") Integer year);
	
	
	public List<listDataCheckImport> getDataCheckImport(
			@Param("syain") String syain,
			@Param("lang") String lang,@Param("year") Integer year);

	public List<listDataCheckImport> getListCSG01(@Param("modelId") Long modelId,
			@Param("syain") String syain,@Param("year") Long year);

	public List<SkillStatusDomain> getListCSG02(@Param("lcCode") Long lcCode, @Param("clsCode") Long clsCode, 
			@Param("mdlCode") Long mdlCode, @Param("syain") String syain,@Param("year") Long year);

	public void updateEvalEditData(
			@Param("skillDataList") List<SkillStatusDomain> skillDataList,
			@Param("targetUserId") String targetUserId,
			@Param("year") int year,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
	
		public void updateForApprove(
			@Param("userId") String userId,
			@Param("evaluator") String evaluator,
			@Param("programId") String programId,
			@Param("syain") String syain,
			@Param("year") int year,
			@Param("LCCD") int LCCD,
			@Param("CLSCD") int CLSCD,
			@Param("MDLCD") int MDLCD,
			@Param("status") int status
		);
}
