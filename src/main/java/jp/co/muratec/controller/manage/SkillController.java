package jp.co.muratec.controller.manage;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import lombok.AllArgsConstructor;
import lombok.Data;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;

import jp.co.muratec.domain.dialogs.manual.ManualDataDomain;
import jp.co.muratec.domain.manage.Column.LcKikaiDomain;
import jp.co.muratec.domain.manage.Skill.APIParam.CreateNextYearSkillParamDomain;
import jp.co.muratec.domain.manage.Skill.APIParam.DeleteSkillParamDomain;
import jp.co.muratec.domain.manage.Skill.APIParam.InsertSkillParamDomain;
import jp.co.muratec.domain.manage.Skill.APIParam.UpdateSkillParamDomain;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillDetailDomain;
import jp.co.muratec.domain.manage.Skill.APIResult.SkillListDomain;
import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import jp.co.muratec.mapper.dialogs.LcDialogMapper;
import jp.co.muratec.service.dialogs.LcDialogService;
import jp.co.muratec.service.manage.SkillService;
import jp.co.muratec.service.options.SkillOptionsService;

import org.springframework.web.bind.annotation.*;

/** 繧ｹ繧ｭ繝ｫ逋ｻ骭ｲ逕ｻ髱｢ */
@Api(tags = {"#邂｡逅�逕ｨ繝槭せ繧ｿ", "#繧ｹ繧ｭ繝ｫ繝槭せ繧ｿ"}, description = " ")
@RestController
public class SkillController {

    @Autowired
	private SkillService skillService;
    @Autowired
	private SkillOptionsService skillOptionsService;
    @Autowired
	private LcDialogService lcMapper;
	//Options逕ｻ髱｢陦ｨ遉ｺ逕ｨ繝�繝ｼ繧ｿ
	@Data
		@AllArgsConstructor
		class OptionsListResponse{
		List<OptionsListDomain> lcList;
		List<OptionsListDomain> classList;
		List<OptionsListDomain> modelList;
		List<OptionsListDomain> workList;
		List<OptionsListDomain> partsList;
		List<LcKikaiDomain> lcSettingList;
		Integer nowYear;
	}
	@ApiOperation(
		value = "繝励Ν繝�繧ｦ繝ｳ繝｡繝九Η繝ｼ繝�繝ｼ繧ｿ蜿門ｾ�", 
		notes = "讀懃ｴ｢譚｡莉ｶ縺ｫ菴ｿ逕ｨ縺吶ｋ繝励Ν繝�繧ｦ繝ｳ繝｡繝九Η繝ｼ繝�繝ｼ繧ｿ繧貞叙蠕励＠縺ｾ縺吶��",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/skill/getOptions")
	ResponseEntity<OptionsListResponse> getOptions(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new OptionsListResponse(
				skillOptionsService.getLC(lang),
				skillOptionsService.getClass(lang),
				skillOptionsService.getModel(lang),
				skillOptionsService.getWork(lang),
				skillOptionsService.getParts(lang),
				lcMapper.lcSettingList(),
				skillService.getNowYear()
			)
		);
	}
	
	
	//繧ｹ繧ｭ繝ｫ讀懃ｴ｢邨先棡逕ｻ髱｢陦ｨ遉ｺ逕ｨ繝�繝ｼ繧ｿ
	@Data
	@AllArgsConstructor
	class SkillListResponse{
			List<SkillListDomain> SkillList;
	}

	//////////繧ｹ繧ｭ繝ｫ讀懃ｴ｢邨先棡 蜿門ｾ�//////////
	@ApiOperation(
		value = "讀懃ｴ｢邨先棡繝�繝ｼ繧ｿ蜿門ｾ�", 
		notes = "讀懃ｴ｢譚｡莉ｶ縺ｫ蜷郁�ｴ縺吶ｋ繧ｹ繧ｭ繝ｫ縺ｮ荳�隕ｧ繧貞叙蠕励＠縺ｾ縺吶��<br>" + 
				"縲心TEP2縲代Ξ繧ｹ繝昴Φ繧ｹ縺ｫ繝槭ル繝･繧｢繝ｫ莉ｶ謨ｰ蛻励♀繧医�ｳ繝輔Λ繧ｰ(繧ｹ繧ｭ繝ｫ蟇ｾ雎｡諡�轤ｹ驛ｨ鄂ｲ)蛻励ｒ霑ｽ蜉�縺励∪縺吶��",
		tags = {"!!STEP2"}
	)
	@GetMapping("/api/manage/skill/getList")
	ResponseEntity<SkillListResponse> getSkillList(  
		@RequestParam(name = "lcCode", required = false) Integer lcCode,
		@RequestParam(name = "classCode", required = false) Integer classCode,
		@RequestParam(name = "modelCode", required = false) Integer modelCode,
		@RequestParam(name = "workCode", required = false) Integer workCode,
		@RequestParam(name = "partsCode", required = false) Integer partsCode,
		@RequestParam(name = "skillRequired", required = false) Integer skillRequired,
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new SkillListResponse(
				skillService.getSkillList(
					lcCode, 
					classCode, 
					modelCode, 
					workCode,
					partsCode,
					skillRequired,
					lang
				)
			)
		);
	}


	@Data
	@AllArgsConstructor
	class SkillDetailResponse{
			SkillDetailDomain SkillDetail;
	}
	//////////繧ｹ繧ｭ繝ｫ隧ｳ邏ｰ 蜿門ｾ�//////////
	@ApiOperation(
		value = "繧ｹ繧ｭ繝ｫ隧ｳ邏ｰ蜿門ｾ�", 
		notes = "荳ｭ螟ｮ繧ｰ繝ｪ繝�繝峨〒驕ｸ謚槭＠縺溘せ繧ｭ繝ｫ縺ｮ隧ｳ邏ｰ諠�蝣ｱ(蜿ｳ繝壹う繝ｳ逕ｨ諠�蝣ｱ)繧貞叙蠕励＠縺ｾ縺吶��",
		tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/skill/getDetail")
	ResponseEntity<SkillDetailResponse> getSkillDetail(  
		@RequestParam("skillCode") int skillCode
	) throws Exception{
		return ResponseEntity.ok(new SkillDetailResponse(
			skillService.getSkillDetail(
				skillCode
			)
		));		
	}

	//////////繧ｹ繧ｭ繝ｫ 霑ｽ蜉�//////////
	@ApiOperation(
		value = "繧ｹ繧ｭ繝ｫ霑ｽ蜉�", 
		notes = "蜿ｳ繝壹う繝ｳ縺ｧ邱ｨ髮�縺励◆蜀�螳ｹ縺ｮ繧ｹ繧ｭ繝ｫ繧呈眠隕剰ｿｽ蜉�縺励∪縺吶��",
		tags = {"!STEP1", "繝�繝ｼ繧ｿ繝吶�ｼ繧ｹ譖ｴ譁ｰ"}
	)
	@PostMapping("/api/manage/skill/insert")
	void insertSkill(
		@RequestBody InsertSkillParamDomain param
	) throws Exception{
		skillService.insertSkill(param);
	}


	//////////繧ｹ繧ｭ繝ｫ 譖ｴ譁ｰ//////////
	@ApiOperation(
		value = "繧ｹ繧ｭ繝ｫ譖ｴ譁ｰ", 
		notes = "蜿ｳ繝壹う繝ｳ縺ｧ邱ｨ髮�縺励◆蜀�螳ｹ縺ｮ繧ｹ繧ｭ繝ｫ繧剃ｸ頑嶌縺肴峩譁ｰ縺励∪縺吶��",
		tags = {"!STEP1", "繝�繝ｼ繧ｿ繝吶�ｼ繧ｹ譖ｴ譁ｰ"}
	)
	@PostMapping("/api/manage/skill/update")
	void updateSkill(
		@RequestBody UpdateSkillParamDomain param,
		@RequestParam(name = "registerBusyoCodes", required = false) List<Integer> registerBusyoCodes,
	    @RequestParam(name = "removeBusyoCodes", required = false) List<Integer> removeBusyoCodes
	   // @RequestParam(name = "removeManual", required = false) List<ManualDataDomain> removeManual
//		@RequestParam("skillCode") int skillCode,
//	    @RequestParam("userId") String userId
	) throws Exception {
		skillService.updateSkill(param,registerBusyoCodes, removeBusyoCodes);
	}

	
	//////////繧ｹ繧ｭ繝ｫ 蜑企勁//////////
	@ApiOperation(
		value = "繧ｹ繧ｭ繝ｫ蜑企勁", 
		notes = "蜿ｳ繝壹う繝ｳ縺ｧ邱ｨ髮�縺励◆蜀�螳ｹ縺ｮ繧ｹ繧ｭ繝ｫ繧定ｫ也炊蜑企勁縺励∪縺吶��",
		tags = {"!STEP1", "繝�繝ｼ繧ｿ繝吶�ｼ繧ｹ譖ｴ譁ｰ"}
	)
	@PostMapping("/api/manage/skill/delete")
	void deleteSkill(
		@RequestBody DeleteSkillParamDomain param
	) throws Exception {
		skillService.deleteSkill(param);
	}



		
	//////////譚･譛溘せ繧ｭ繝ｫ 菴懈��//////////
	@ApiOperation(
		value = "譚･譛溘せ繧ｭ繝ｫ菴懈��", 
		notes = "蜈ｨ縺ｦ縺ｮ繝ｦ繝ｼ繧ｶ縺ｮ迴ｾ陦後�ｮ譛溘�ｮ繧ｹ繧ｭ繝ｫ蜈･蜉帙ｒ蠑ｷ蛻ｶ逧�縺ｫ邨ゆｺ�縺励�∵ｬ｡縺ｮ譛溘↓遘ｻ陦後＆縺帙∪縺吶��",
		tags = {"!STEP1", "繝�繝ｼ繧ｿ繝吶�ｼ繧ｹ譖ｴ譁ｰ"}
	)
	@PostMapping("/api/manage/skill/createNextYearSkill")
	void createNextYearSkill(
		@RequestBody CreateNextYearSkillParamDomain param
	) throws Exception{
		skillService.createNextYearSkill(param);
	}
		
}
