package jp.co.muratec.mapper.importExcel;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ImportLevelMapper {
	
	public Long checkRequired(
			@Param("modelCode") Long modelCode,
			@Param("workCode") Long workCode
		);
	
	public void insertLevel(
			@Param("modelCode") Long modelCode,
			@Param("levelValue") int levelValue,
			@Param("workCode") Long workCode,
			@Param("requestNumber") int requestNumber,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
	
	public void updateLevel(
			@Param("modelCode") Long modelCode,
			@Param("levelValue") int levelValue,
			@Param("workCode") Long workCode,
			@Param("requestNumber") int requestNumber,
			@Param("UserId") String UserId,
			@Param("programId") String programId,
			@Param("levelSeqNo") int levelSeqNo
		);
		
	public void deleteLevel(
			@Param("userId") String userId,
			@Param("programId") String programId,
			@Param("levelSeqNo") int levelSeqNo
		);
	public Integer getDELFLG(@Param("lv_seqNo") int lv_seqNo);
}
