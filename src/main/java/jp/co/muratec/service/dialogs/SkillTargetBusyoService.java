package jp.co.muratec.service.dialogs;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.Util.domain.programIdEnum;
import jp.co.muratec.domain.dialogs.skillTargetBusyo.SkillTargetBusyoDomain;
import jp.co.muratec.mapper.dialogs.SkillTargetBusyoMapper;
import jp.co.muratec.service.ServiceBase;

@Service
@Transactional
public class SkillTargetBusyoService extends ServiceBase{
	@Autowired
	SkillTargetBusyoMapper skillTargetBusyoMapper;

	private String getProgramId(){
        return programIdEnum.CSG_MNG.name();
	}

	public List<SkillTargetBusyoDomain> getList(
		Integer departmentCode,
		Integer officeId,
		Integer busyoNo,
		int skillCode,
		int selectedType,
		String lang
	) throws Exception{
		return skillTargetBusyoMapper.getList(skillCode, lang, departmentCode, officeId, busyoNo, selectedType);
	}

	
	public void register(
        List<Integer> registerBusyoCodes,
        List<Integer> removeBusyoCodes,
		int skillCode,
        String userId
	) throws Exception{
		if(registerBusyoCodes != null && registerBusyoCodes.size() > 0){
			skillTargetBusyoMapper.register(skillCode, registerBusyoCodes, userId, getProgramId());
		}
		
		if(removeBusyoCodes != null && removeBusyoCodes.size() > 0){
			skillTargetBusyoMapper.remove(skillCode, removeBusyoCodes);
		}
	}

}
