package jp.co.muratec.service.options;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import jp.co.muratec.mapper.options.EditOptionsMapper;

@Service
@Transactional(readOnly = true)
public class EditOptionsService {

	@Autowired
	private EditOptionsMapper editOptionsMapper;
	
	public List<OptionsListDomain> getEval(String userId, String lang){
		return editOptionsMapper.getEval(userId, lang);
	}
	
	public List<Integer> getYear(String userId) {
		return editOptionsMapper.getYear(userId);
	}
}
