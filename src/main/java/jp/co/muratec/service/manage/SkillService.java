package jp.co.muratec.service.manage;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.dialogs.manual.ManualDataDomain;
import jp.co.muratec.domain.manage.Skill.APIParam.CreateNextYearSkillParamDomain;
import jp.co.muratec.domain.manage.Skill.APIParam.DeleteSkillParamDomain;
import jp.co.muratec.domain.manage.Skill.APIParam.InsertSkillParamDomain;
import jp.co.muratec.domain.manage.Skill.APIParam.UpdateSkillParamDomain;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillDetailDomain;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillListDomain;
import jp.co.muratec.mapper.dialogs.ManualMapper;
import jp.co.muratec.mapper.dialogs.SkillTargetBusyoMapper;
import jp.co.muratec.mapper.manage.SkillMapper;
import jp.co.muratec.service.dialogs.ManualService;
import jp.co.muratec.Util.domain.DateGetEnum;
import jp.co.muratec.Util.domain.programIdEnum;

@Service
@Transactional(readOnly = true)
public class SkillService extends BaseManageService {
	
	@Autowired
	private SkillMapper skillMapper;
	
	@Autowired 
	private ManualMapper manualMapper;
		
	@Autowired
	SkillTargetBusyoMapper skillTargetBusyoMapper;
	private String getProgramId(){
		return programIdEnum.CSG_MNG.name();
	}
	
	public Integer getNowYear()
	{
		return skillMapper.getNowYear();
	}
	
	public List<SkillListDomain> getSkillList(
		Integer lcCode, 
		Integer classCode, 
		Integer modelCode, 
		Integer workCode,
		Integer partsCode,
		Integer skillRequired,
		String lang
	) throws Exception{
		return skillMapper.getSkillList(
			lcCode,
			classCode,
			modelCode,
			workCode,
			partsCode,
			skillRequired,
			lang
		);
	}
	
	public SkillDetailDomain getSkillDetail(
		int skillCode
	) throws Exception{
		return skillMapper.getSkillDetail(skillCode);
	}
	
	public void insertSkill(InsertSkillParamDomain param) {
		skillMapper.insertSkill(
			param.getLcCode(), 
			param.getClassCode(), 
			param.getModelCode(), 
			param.getWorkCode(), 
			param.getPartsCode(), 
			param.getName_ja(), 
			param.getDetail_ja() == null 
				? "" 
				: param.getDetail_ja(), 
			param.getName_en(), 
			param.getDetail_en() == null 
				? "" 
				: param.getDetail_en(), 
			param.getName_zh(), 
			param.getDetail_zh() == null 
				? "" 
				: param.getDetail_zh(), 
			param.getName_zw(), 
			param.getDetail_zw() == null 
				? "" 
				: param.getDetail_zw(), 
			param.getOdr() == null 
				? 0
				: param.getOdr().intValue(),  
			(param.getDayEnable() == null || param.getDayEnable().length() == 0)
				? DateGetEnum.Date.getNowTime()
				: param.getDayEnable() ,
			param.getRequiredFlg(),
			US.getUserId(), 
			getProgramId()
		);
	}
	
	
	public void updateSkill(UpdateSkillParamDomain param, List<Integer> registerBusyoCodes,
	        List<Integer> removeBusyoCodes
		) throws Exception {
		skillMapper.updateSkill(
			param.getSkillCode(), 
			param.getLcCode(), 
			param.getClassCode(), 
			param.getModelCode(), 
			param.getWorkCode(), 
			param.getPartsCode(), 
			param.getName_ja(), 
			param.getDetail_ja() == null 
				? "" 
				: param.getDetail_ja(), 
			param.getName_en(), 
			param.getDetail_en() == null 
				? "" 
				: param.getDetail_en(), 
			param.getName_zh(), 
			param.getDetail_zh() == null 
				? "" 
				: param.getDetail_zh(), 
			param.getName_zw(), 
			param.getDetail_zw() == null 
				? "" 
				: param.getDetail_zw(), 
			param.getOdr() == null 
				? 0
				: param.getOdr().intValue(),  
			(param.getDayEnable() == null || param.getDayEnable().length() == 0)
				? DateGetEnum.Date.getNowTime()
				: param.getDayEnable() ,
			param.getRequiredFlg(),
			US.getUserId(), 
			getProgramId()
		);
		
		if(registerBusyoCodes != null && registerBusyoCodes.size() > 0){
			skillTargetBusyoMapper.register(param.getSkillCode(), registerBusyoCodes, US.getUserId(), getProgramId());
		}
		
		if(removeBusyoCodes != null && removeBusyoCodes.size() > 0){
			skillTargetBusyoMapper.remove(param.getSkillCode(), removeBusyoCodes);
		}
		if(param.getRegisterManual() != null && param.getRegisterManual().size() > 0) {
			for(int i = 0 ; i < param.getRegisterManual().size() ; i++) {
				manualMapper.addManual(param.getSkillCode(),
									   param.getRegisterManual().get(i).getLang(),	
									   param.getRegisterManual().get(i).getManualName(), 
									   param.getRegisterManual().get(i).getManualUrl(), 								    
									   US.getUserId(),
									   getProgramId());
			}						
		}
		if(param.getRemoveManual() != null && param.getRemoveManual().size() > 0) {
			for(int j = 0; j < param.getRemoveManual().size(); j++) {
				manualMapper.removeManual(param.getSkillCode(), 
										   param.getRemoveManual().get(j).getLang(), 
										   param.getRemoveManual().get(j).getManualSeq(), 
										   US.getUserId(),
										   getProgramId());
			}
		}
		
	}
	
	public void deleteSkill(DeleteSkillParamDomain param) {
		skillMapper.deleteSkill(
			param.getSkillCode(),  
			US.getUserId(), 
			getProgramId()
		);
	}
	
	public void createNextYearSkill(
		CreateNextYearSkillParamDomain param
	) throws Exception {
		skillMapper.createNextYearSkill(
			param.getNextYear(),
			US.getUserId(),
			getProgramId()
		);
	}
	
}
