package jp.co.muratec.mapper.dialogs;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.dialogs.manual.ManualDataDomain;

@Mapper
public interface ManualMapper {

	public List<ManualDataDomain> getList(
		@Param("skillCode") int skillCode,
		@Param("lang") String lang
	);

	public String getFilename(
		@Param("skillCode") int skillCode,
		@Param("lang") String lang,
		@Param("FileSeqNo") int FileSeqNo
	);

	public void addManual(
		@Param("skillCode") int skillCode,
		@Param("lang") String lang,
		@Param("manualName") String fileName,
		@Param("manualUrl") String manualUrl,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public void reviseManual(
		@Param("skillCode") int skillCode,
		@Param("lang") String lang,
		@Param("fileName") String fileName,
		@Param("userId") String userId,
		@Param("programId") String programId
	);

	public void removeManual(
		@Param("skillCode") int skillCode,
		@Param("lang") String lang,
		@Param("manualSeq") Long manualSeq,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public List<ManualDataDomain> getListforExport(
			@Param("skillCode") int skillCode
		);
	
}
