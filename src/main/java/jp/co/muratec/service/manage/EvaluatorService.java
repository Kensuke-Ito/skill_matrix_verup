package jp.co.muratec.service.manage;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.Util.domain.programIdEnum;
import jp.co.muratec.domain.manage.Evaluator.APIParam.DeleteEvaluatorParamDomain;
import jp.co.muratec.domain.manage.Evaluator.APIParam.InsertEvaluatorParamDomain;
import jp.co.muratec.domain.manage.Evaluator.APIParam.UpdateEvaluatorParamDomain;
import jp.co.muratec.domain.manage.Evaluator.APIResult.EvaluatorListDomain;
import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import jp.co.muratec.mapper.manage.EvaluatorMapper;
import jp.co.muratec.mapper.options.EditOptionsMapper;
import jp.co.muratec.exception.UserNotRegisteredException;

@Service
@Transactional(readOnly = true)
public class EvaluatorService extends BaseManageService {

	@Autowired
	private EvaluatorMapper evaluatorMapper;
	
	private String getProgramId(){
        return programIdEnum.CSG_MNG.name();
	}
	
	public List<EvaluatorListDomain> getEvaluatorList(
		String lang, 
		String evaluatorName, 
		String departmentCode, 
		String officeId, 
		Integer busyoCode
	) throws Exception {
		return evaluatorMapper.getEvaluatorList(
			lang, 
			searchStringCushion(evaluatorName, matchType.partial), 
			departmentCode, 
			officeId, 
			busyoCode
		);
	}

	public List<OptionsListDomain> getEval(String busyoCode){
		return evaluatorMapper.getEval(busyoCode);
	}
	
	public void insertEvaluator(
		InsertEvaluatorParamDomain param
	) throws Exception {
		int isAdded = evaluatorMapper.insertEvaluator(
				param.getEvaluatorCode(), 
				param.getBusyoCode(), 
				param.getEvaluatorOrder(), 
				US.getUserId(), 
				getProgramId()
			);
		if(isAdded == 0){
			throw new UserNotRegisteredException();
		}
	}
	
	public void updateEvaluator(
		UpdateEvaluatorParamDomain param
	) throws Exception {
		int isUpdated = evaluatorMapper.updateEvaluator(
				param.getEvaluatorSeqno(), 
				param.getEvaluatorCode(), 
				param.getBusyoCode(), 
				param.getEvaluatorOrder(), 
				US.getUserId(), 
				getProgramId()
			);
		if(isUpdated == 0){
			throw new UserNotRegisteredException();
		}
	}
	
	public void deleteEvaluator(
		DeleteEvaluatorParamDomain param
	) {
		evaluatorMapper.deleteEvaluator(
			param.getEvaluatorSeqno()
		);
	}
	
}