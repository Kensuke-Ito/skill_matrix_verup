package jp.co.muratec.service.manage;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.manage.Level.APIResult.LevelListDomain;
import jp.co.muratec.Util.domain.programIdEnum;
import jp.co.muratec.domain.manage.Level.APIParam.DeleteLevelParamDomain;
import jp.co.muratec.domain.manage.Level.APIParam.InsertLevelParamDomain;
import jp.co.muratec.domain.manage.Level.APIParam.UpdateLevelParamDomain;
import jp.co.muratec.mapper.manage.LevelMapper;

@Service
@Transactional(readOnly = true)
public class LevelService extends BaseManageService {

	@Autowired
	private LevelMapper levelMapper;
	
	private String getProgramId(){
		return programIdEnum.CSG_MNG.name();
	}

	public List<LevelListDomain> getLevelList(
		String modelCode,
		String workCode,
		String lang
	) throws Exception
	{
		return levelMapper.getLevelList(
			modelCode, 
			workCode,
			lang
		);
	}
		
	public void insertLevel(
		InsertLevelParamDomain param
	) throws Exception
	{
		levelMapper.insertLevel(
			param.getModelCode(),
			param.getLevelValue(),
			param.getWorkCode(),
			param.getRequestNumber(),
			US.getUserId(), 
			getProgramId()
		);
	}
	public Long checkRequired(UpdateLevelParamDomain param) throws Exception{
		return levelMapper.checkRequired(
				param.getModelCode(), 
				param.getLevelValue(), 
				param.getWorkCode(), 
				param.getRequestNumber(),  
				US.getUserId(), 
				getProgramId(),
				param.getLevelSeqNo()
			);
	}
	public void updateLevel(
		UpdateLevelParamDomain param
	) throws Exception
	{
		levelMapper.updateLevel(
			param.getModelCode(), 
			param.getLevelValue(), 
			param.getWorkCode(), 
			param.getRequestNumber(),  
			US.getUserId(), 
			getProgramId(),
			param.getLevelSeqNo()
		);
	}
	
	public void deleteLevel(
		DeleteLevelParamDomain param
	) throws Exception
	{
		levelMapper.deleteLevel( 
			US.getUserId(), 
			getProgramId(),
			param.getLevelSeqNo()
		);
	}
	
}
