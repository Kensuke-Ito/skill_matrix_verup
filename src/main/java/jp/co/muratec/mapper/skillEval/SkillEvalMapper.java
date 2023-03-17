package jp.co.muratec.mapper.skillEval;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.skillEval.DBRecord.CsgvLvDomain;
import jp.co.muratec.domain.skillEval.DBRecord.CsgvScoreDomain;

@Mapper
public interface SkillEvalMapper {

	public List<CsgvScoreDomain> GetCsgvScore(
		@Param("syain") List<String> syain,
		@Param("year") Integer year
	);
	
	public List<CsgvLvDomain> GetCsgvLv(
		@Param("lang") String lang
	);
	
}
