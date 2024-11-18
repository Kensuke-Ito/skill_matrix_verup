package jp.co.muratec.mapper.manage;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.manage.Evaluator.APIResult.EvaluatorListDomain;
import jp.co.muratec.domain.options.APIResult.OptionsListDomain;

@Mapper
public interface EvaluatorMapper {

	List<EvaluatorListDomain> getEvaluatorList(
		@Param("lang") String lang,
		@Param("evaluatorName") String evaluatorName,
		@Param("departmentCode") String departmentCode,
		@Param("officeId") String officeId,
		@Param("busyoCode") Integer busyoCode
	);

	public List<OptionsListDomain> getEval(
		@Param("busyoCode") String busyoCode,
		@Param("lang") String lang
	);
	
	public int insertEvaluator(
		@Param("evaluatorCode") String evaluatorCode,
		@Param("busyoCode") int busyoCode,
		@Param("evaluatorOrder") int evaluatorOrder,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public int updateEvaluator(
		@Param("evaluatorSeqno") int evaluatorSeqno,
		@Param("evaluatorCode") String evaluatorCode,
		@Param("busyoCode") int busyoCode,
		@Param("evaluatorOrder") int evaluatorOrder,
		@Param("userId") String userId,
		@Param("programId") String programId
	);
	
	public void deleteEvaluator(
		@Param("evaluatorSeqno") int evaluatorSeqno
	);
	
}