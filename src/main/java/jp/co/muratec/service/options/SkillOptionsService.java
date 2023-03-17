package jp.co.muratec.service.options;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import jp.co.muratec.mapper.options.SkillOptionsMapper;

@Service
@Transactional(readOnly = true)
public class SkillOptionsService {

	@Autowired
	private SkillOptionsMapper skillOptionsMapper;
	
	public List<OptionsListDomain> getLC(String lang){
		return skillOptionsMapper.getLC(lang);
	}
	
	public List<OptionsListDomain> getClass(String lang){
		return skillOptionsMapper.getClass(lang);
	}
	
	public List<OptionsListDomain> getModel(String lang){
		return skillOptionsMapper.getModel(lang);
	}
	
	public List<OptionsListDomain> getWork(String lang){
		return skillOptionsMapper.getWork(lang);
	}
	
	public List<OptionsListDomain> getParts(String lang){
		return skillOptionsMapper.getParts(lang);
	}
	
	public List<OptionsListDomain> getYears(){
		return skillOptionsMapper.getYears();
	}
	 
}
