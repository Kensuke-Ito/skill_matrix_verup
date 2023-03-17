package jp.co.muratec.service.checker;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.checker.CheckSkillLv.APIResult.*;
import jp.co.muratec.domain.checker.CheckSkillLv.DBRecord.CheckSkillLvRawDomain;
import jp.co.muratec.domain.skillEval.InternalUse.SkillEvalResultDomain;
import jp.co.muratec.mapper.checker.CheckSkillLvMapper;
import jp.co.muratec.service.ServiceBase;
import jp.co.muratec.service.skillEval.SkillEvalService;

@Service
@Transactional(readOnly = true)
public class CheckSkillLvService extends ServiceBase {

	@Autowired
	private CheckSkillLvMapper checkSkillLvMapper;
	
	@Autowired
	private SkillEvalService skillEvalService;

	public List<CheckSkillLvResultDomain> Search(
		String lang,
		Integer classCode,
		Integer modelCode,
		String employeeCode,
		String employeeName,
		Integer busyoNo,
		String departmentCode,
		String officeId,
		Integer level,
		Integer lcCode,
		String year
	) throws Exception {

		//データ取得
		Integer nowyear = checkSkillLvMapper.GetNowYear();
		
		List<CheckSkillLvRawDomain> RawResult = checkSkillLvMapper.Search(
			lang, 
			classCode, 
			modelCode, 
			searchStringCushion(employeeCode, matchType.partial),
			searchStringCushion(employeeName, matchType.partial), 
			busyoNo, 
			departmentCode, 
			officeId,
			lcCode,
			year
		);
		
		List<SkillEvalResultDomain> SkillEvalResultList = skillEvalService.getSkillEvalTable(
			RawResult.stream().map(el -> el.getEmployeeNo()).filter(el->el != null).distinct().collect(Collectors.toList()), 
			Integer.parseInt(year),
			lang
		);

		//戻り値の組み立て
		List<CheckSkillLvResultDomain> res = new ArrayList<>();
		for(CheckSkillLvRawDomain record : RawResult) {
			
			List<SkillEvalResultDomain> filtered =
				SkillEvalResultList.stream()
					.filter(
						el ->
							el.getSyain().equals(record.getEmployeeNo()) &&
							el.getModelCode() == record.getModelCode()
					)
					.collect(Collectors.toList());

			if (filtered.size() > 0) {
				int nowLv = filtered.get(0).getNowLv();
				if(
					level == null ||
					level.intValue() == nowLv 
				) {
					res.add(  
						new CheckSkillLvResultDomain(
							record.getEmployeeNo(),
							record.getEmployeeName(),
							record.getClassName(),
							record.getModelName(),
							nowLv,
							record.getDepartmentName(),
							record.getOfficeName(),
							record.getBusyoNameA(),
							record.getBusyoNameB(),
							record.getLcName(),
							record.getYear()
						)
					);
				}		
			}
		}
		return res;
		
	}	
}
