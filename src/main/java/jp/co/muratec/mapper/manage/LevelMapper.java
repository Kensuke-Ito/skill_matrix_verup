package jp.co.muratec.mapper.manage;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.manage.Level.APIResult.LevelListDomain;

@Mapper
public interface LevelMapper {

	public List<LevelListDomain> getLevelList(
		@Param("modelCode") String modelCode,
		@Param("workCode") String workCode,
		@Param("lang") String lang
	);
		
	public void insertLevel(
		@Param("modelCode") int modelCode,
		@Param("levelValue") int levelValue,
		@Param("workCode") int workCode,
		@Param("requestNumber") int requestNumber,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	public Long checkRequired(
		@Param("modelCode") int modelCode,
		@Param("levelValue") int levelValue,
		@Param("workCode") int workCode,
		@Param("requestNumber") int requestNumber,
		@Param("UserId") String UserId,
		@Param("programId") String programId,
		@Param("levelSeqNo") int levelSeqNo
	);
	public void updateLevel(
		@Param("modelCode") int modelCode,
		@Param("levelValue") int levelValue,
		@Param("workCode") int workCode,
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
	
}
