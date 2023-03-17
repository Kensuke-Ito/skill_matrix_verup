package jp.co.muratec.service.dialogs;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.dialogs.EvaledUser.APIResult.EvaledUserResultDomain;
import jp.co.muratec.mapper.dialogs.EvaledUserMapper;
import jp.co.muratec.service.ServiceBase;

@Service
@Transactional(readOnly = true)
public class EvaledUserService extends ServiceBase{

	@Autowired
	EvaledUserMapper evaledUserMapper;
	
	public List<EvaledUserResultDomain> search(
		String lang, 
		String departmentCode, 
		String officeId, 
		Integer busyoNo, 
		Integer modelCode, 
		String employeeCode, 
		String employeeName,
		String evalUsrid,
		Integer statusCode
	) throws Exception{
		return evaledUserMapper.search(
			lang, 
			departmentCode, 
			officeId, 
			busyoNo,
			modelCode,
			searchStringCushion(employeeCode, matchType.partial), 
			searchStringCushion(employeeName, matchType.partial),
			searchStringCushion(evalUsrid, matchType.partial),
			statusCode
		);
	}
}
