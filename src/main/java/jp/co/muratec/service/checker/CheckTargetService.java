package jp.co.muratec.service.checker;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.checker.CheckTarget.APIResult.CheckTargetResultDomain;
import jp.co.muratec.mapper.checker.CheckTargetMapper;
import jp.co.muratec.service.ServiceBase;

@Service
@Transactional(readOnly = true)
public class CheckTargetService extends ServiceBase {

	@Autowired
	private CheckTargetMapper checkTargetMapper;
	
	/**
	 * @param targetAchieved 螳御ｺ��ｼ�1 譛ｪ螳御ｺ��ｼ�0 譛ｪ謖�螳夲ｼ�-1
	 */
	public List<CheckTargetResultDomain> Search(
		String lang,
		Integer classCode,
		Integer modelCode,
		String employeeCode,
		String employeeName,
		String evaluatorCode,
		String evaluatorName,
		Integer busyoNo,
		String departmentCode,
		String officeId,
		int targetAchived,
		String lcCode
	) throws Exception{
		return (
			checkTargetMapper.Search(
				lang, 
				classCode, 
				modelCode, 
				searchStringCushion(employeeCode, matchType.partial), 
				searchStringCushion(employeeName, matchType.partial), 
				searchStringCushion(evaluatorCode, matchType.partial), 
				searchStringCushion(evaluatorName, matchType.partial), 
				busyoNo, 
				departmentCode, 
				officeId, 
				targetAchived,
				lcCode
			)
		);
	}
	

	
}
