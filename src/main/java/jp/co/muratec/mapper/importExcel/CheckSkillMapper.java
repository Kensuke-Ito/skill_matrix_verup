package jp.co.muratec.mapper.importExcel;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.importExcel.EvaluatorForUpdateDomain;
import jp.co.muratec.domain.importExcel.InsiderEmployeeForUpdateDomain;
import jp.co.muratec.domain.importExcel.LevelForUpdateDomain;
import jp.co.muratec.domain.importExcel.SkillDetailForUpdate;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillListDomain;

@Mapper
public interface CheckSkillMapper {

		//LC
		public Long getLC(
			@Param("nameLc") String nameLc
		);
		
		//分類
		public Long getClass(
			@Param("className") String className
		);

		//機種
		public Long getModel(
			@Param("modelName") String modeName
		);

		//作業
		public Long getWork(
			@Param("workName") String workName
		);

		//部位
		public Long getParts(
			@Param("partName") String partName
		);
		
		//Busyo
		public Long getBusyo(
			@Param("busyoName") String busyoName
		);
		
		// employee name
		public String getEmployee(
			@Param("employeeName") String employeeName
		);
		
		
		public String getEmployeeCode(
			@Param("employeeName") String employeeName
		);
		
		public Integer checkExistEmployeeCode(
				@Param("employeeCode") String employeeCode
		);
		
		
		public String getDepartment(
				@Param("department") String department
		);
		
		
		public String getOffice(
				@Param("office") String office
		);
		
		public SkillDetailForUpdate getSequenceForUpdateSkill(
				@Param("skillCode") Long skillCode				
				);
		
		public LevelForUpdateDomain getSequenceForUpdateLevel(
				@Param("lv_seqNo") int lv_seqNo
				);
		
		public EvaluatorForUpdateDomain getSequenceForUpdateEvaluator(
				@Param("evaluatorSeqno") int evaluatorSeqno
				);
		
		public InsiderEmployeeForUpdateDomain getSequenceForUpdateInsiderEmployee(
				@Param("employeeSeqno") int employeeSeqno
				);
		public String getSyain(@Param("syainseq") int syainseq);
		
		public Integer checkRegistedEmployeeCode(@Param("syain") String syain);
		
		public String getEmployeeByCode(@Param("syain") String syain);

		
}
