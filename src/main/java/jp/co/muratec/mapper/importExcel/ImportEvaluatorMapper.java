package jp.co.muratec.mapper.importExcel;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

@Mapper
public interface ImportEvaluatorMapper {
	public void insertEvaluator(
			@Param("evaluatorCode") String evaluatorCode,
			@Param("busyoCode") Long busyoCode,
			@Param("evaluatorOrder") int evaluatorOrder,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
		
	public int updateEvaluator(
			@Param("evaluatorSeqno") int evaluatorSeqno,
			@Param("evaluatorCode") String evaluatorCode,
			@Param("busyoCode") Long busyoCode,
			@Param("evaluatorOrder") int evaluatorOrder,
			@Param("userId") String userId,
			@Param("programId") String programId
		);
		
		public void deleteEvaluator(
			@Param("evaluatorSeqno") int evaluatorSeqno
		);
		public Integer checkNullEvaluator(@Param("evaluatorSeqno") Integer evaluatorSeqno);
}
