package jp.co.muratec.service.options;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.options.APIResult.*;
import jp.co.muratec.mapper.options.BelongOptionsMapper;

@Service
@Transactional(readOnly = true)
public class BelongOptionsService {
	
	@Autowired
	private BelongOptionsMapper belongOptionsMapper;
	
	public List<OptionsListDomain> getBusyo(String lang){
		return belongOptionsMapper.getBusyo(lang);
	}
	public List<OptionsList2Domain> getBusyo2(String lang){
		return belongOptionsMapper.getBusyo2(lang);
	}
	
	public List<OptionsListDomain> getJigyosyo(String lang){
		return belongOptionsMapper.getJigyosyo(lang);
	}
	public List<OptionsList2Domain> getJigyosyo2(String lang){
		return belongOptionsMapper.getJigyosyo2(lang);
	}
	
	
	public List<OptionsListDomain> getDepartment(String lang){
		return belongOptionsMapper.getDepartment(lang);
	}
	
}
