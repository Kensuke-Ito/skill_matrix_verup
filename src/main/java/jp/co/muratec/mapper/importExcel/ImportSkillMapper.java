package jp.co.muratec.mapper.importExcel;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ImportSkillMapper {
	
	void insertSkillExcel(
			@Param("sklCd") Long sklCd,
			@Param("lc") Long lc,
			@Param("cls") Long cls,
			@Param("model") Long model,
			@Param("work") Long work,
			@Param("parts") Long parts,
			@Param("skillNameJA") String skillNameJA,
			@Param("skillDetailJA") String skillDetailJA,
			@Param("skillNameEN") String skillNameEN,
			@Param("skillDetailEN") String skillDetailEN,
			@Param("skillNameZH") String skillNameZH, 
			@Param("skillDetailZH") String skillDetailZH,
			@Param("skillNameZW") String skillNameZW,
			@Param("skillDetailZW") String skillDetailZW,
			@Param("odr") Integer odr, 
			@Param("dayEnable") String dayEnable, //YYYYMMDD
			@Param("requiredFlag") Integer requiredFlag,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
	
	
	 void updateSkillExcel(
				@Param("sklCd") Long sklCd,
				@Param("lc") Long lc,
				@Param("cls") Long cls,
				@Param("model") Long model,
				@Param("work") Long work,
				@Param("parts") Long parts,
				@Param("skillNameJA") String skillNameJA,
				@Param("skillDetailJA") String skillDetailJA,
				@Param("skillNameEN") String skillNameEN,
				@Param("skillDetailEN") String skillDetailEN,
				@Param("skillNameZH") String skillNameZH, 
				@Param("skillDetailZH") String skillDetailZH,
				@Param("skillNameZW") String skillNameZW,
				@Param("skillDetailZW") String skillDetailZW,
				@Param("odr") Integer odr, 
				@Param("dayEnable") String dayEnable, //YYYYMMDD
				@Param("requiredFlag") Integer requiredFlag,
				@Param("userId") String userId,
				@Param("programId") String programId
	);
	
	void deleteSkillExcel(
			@Param("sklCd") Long sklCd,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
		
	void addManualExcel(
			@Param("sklCd") Long sklCd,
			@Param("lang") String lang,
			@Param("manualName") String manualName,
			@Param("manualUrl") String manualUrl,
			@Param("userId") String userId,
			@Param("programId") String programId
			);
	
	void removeManualExcel(
			@Param("sklCd") Long sklCd,
			@Param("lang") String lang,
			@Param("manualSeq") Long manualSeq,
			@Param("userId") String userId,
			@Param("programId") String programId
			);
	
	void updateManualExcel(
			@Param("sklCd") Long sklCd,
			@Param("lang") String lang,
			@Param("manualSeq") Long manualSeq,		
			@Param("manualName") String manualName,
			@Param("manualUrl") String manualUrl,
			@Param("userId") String userId,
			@Param("programId") String programId
			);
	
	 void skillTargetBusyoRegister(
			@Param("sklCd") Long sklCd,
	        @Param("busyoCodes") Long busyoCodes,
	        @Param("userId") String userId,
			@Param("programId") String programId
		);
	 
	  void skillTargetBusyoRemove(
				@Param("sklCd") Long sklCd,
		        @Param("id") Long id
			);
	  Integer getDELFLG(@Param("sklCd") Long sklCd);
	Long getCSGM20SEQ();
}
