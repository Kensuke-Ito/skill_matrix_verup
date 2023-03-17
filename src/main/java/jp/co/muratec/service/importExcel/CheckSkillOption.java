package jp.co.muratec.service.importExcel;

import org.apache.ibatis.annotations.Param;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.importExcel.EvaluatorForUpdateDomain;
import jp.co.muratec.domain.importExcel.InsiderEmployeeForUpdateDomain;
import jp.co.muratec.domain.importExcel.LevelForUpdateDomain;
import jp.co.muratec.domain.importExcel.SkillDetailForUpdate;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillListDomain;
import jp.co.muratec.mapper.importExcel.CheckSkillMapper;

@Service
@Transactional(readOnly = true)
public class CheckSkillOption {
		@Autowired
		private CheckSkillMapper checkSkillMapper;
		
		public Long getLC(String lcName){
			return checkSkillMapper.getLC(lcName);
		}
		
		public Long getClass(String className){
			return checkSkillMapper.getClass(className);
		}
		
		public Long getModel(String modeName){
			return checkSkillMapper.getModel(modeName);
		}
		
		public Long getWork(String workName){
			return checkSkillMapper.getWork(workName);
		}
		
		public Long getParts(String partName){
			return checkSkillMapper.getParts(partName);
		}
		
		public Long getBusyo(String busyoName) {
			return checkSkillMapper.getBusyo(busyoName);
		}
		
		public String getEmployee(String employeeName) {
			return checkSkillMapper.getEmployee(employeeName);
		}
		
		public String getEmployeeCode(String employeeName) {
			return checkSkillMapper.getEmployeeCode(employeeName);
		}
		
		public Integer checkExistEmployeeCode(String employeeCode) {
			return 	checkSkillMapper.checkExistEmployeeCode(employeeCode);
		}

		
		public String getDepartment(String department) {
			return 	checkSkillMapper.getDepartment(department);
		}
		
		public String getOffice(String office) {
			return checkSkillMapper.getOffice(office);
		}
		
		
		public SkillDetailForUpdate getSequenceForUpdateSkill(Long skillCode) {
			return checkSkillMapper.getSequenceForUpdateSkill(skillCode);
		}
		
		public LevelForUpdateDomain getSequenceForUpdateLevel(int LvSeqNo) {
			return checkSkillMapper.getSequenceForUpdateLevel(LvSeqNo);
		}
		
		public EvaluatorForUpdateDomain getSequenceForUpdateEvaluator(int evaluatorSeqno) {
			return checkSkillMapper.getSequenceForUpdateEvaluator(evaluatorSeqno);
		}
		
		public InsiderEmployeeForUpdateDomain getSequenceForUpdateInsiderEmployee(int employeeSeqno) {
			return checkSkillMapper.getSequenceForUpdateInsiderEmployee(employeeSeqno);
		}
		
		public String getSyain(int syainseq) {
			return checkSkillMapper.getSyain(syainseq);
		}
		
		
		public Integer checkRegistedEmployeeCode(String syain) {
			return checkSkillMapper.checkRegistedEmployeeCode(syain);
		}
		
		public String getEmployeeByCode(String syain) {
			return checkSkillMapper.getEmployeeByCode(syain);
		}
}
