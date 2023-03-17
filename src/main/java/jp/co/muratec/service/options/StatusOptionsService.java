package jp.co.muratec.service.options;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import jp.co.muratec.mapper.options.StatusOptionsMapper;

@Service
@Transactional(readOnly = true)
public class StatusOptionsService {
	
	@Autowired 
	private StatusOptionsMapper statusOptionsMapper;
	
	public List<OptionsListDomain> getStatus(String lang){
		return statusOptionsMapper.getStatus(lang);
	}
}