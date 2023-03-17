package jp.co.muratec.service.skillSetting;

import java.util.List;

import org.apache.ibatis.annotations.Param;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestParam;

import jp.co.muratec.domain.options.APIResult.OptionsList2Domain;
import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import jp.co.muratec.domain.skillSetting.SkillSettingDomain;
import jp.co.muratec.domain.skillSetting.SkillSettingOptions;
import jp.co.muratec.domain.skillSetting.SkillSettingSearchDomain;
import jp.co.muratec.mapper.skillSetting.SkillSettingMapper;
import jp.co.muratec.service.options.BelongOptionsService;
import lombok.AllArgsConstructor;

@Service
public class SkillSettingService {
	@Autowired
	private BelongOptionsService belongOptionsService;
	@Autowired
	private SkillSettingMapper mapper;
	
	public SkillSettingOptions getOptions(String lang) throws Exception {
		SkillSettingOptions res = new SkillSettingOptions();
		res.setOfficeList(belongOptionsService.getJigyosyo2(lang));
		res.setDepartmentList(belongOptionsService.getDepartment(lang));
		res.setBusyoList(belongOptionsService.getBusyo2(lang));
		res.setBusyos(mapper.getBusyos());
		return res;
	}
	
	public List<SkillSettingDomain> getSkillSettings (SkillSettingSearchDomain data, String lang) throws Exception {
		return mapper.getSkillSettings(data.getDepartmentId(), data.getOfficeId(), data.getBusyoId(), lang);
	}
	
	public void updateSkillSettings(List<SkillSettingDomain> list) throws Exception {
		mapper.updateSkillSettings(list, "AKM1001");
	}
	
	public Long getNextYear(Long busyoNo) throws Exception {
		return mapper.getNextYear(busyoNo);
	}
	
	public void nextYearSchedule(Long busyoNo, Long year) throws Exception {
		mapper.nextYearSchedule(busyoNo, year, "AKM1101");
	}
}
