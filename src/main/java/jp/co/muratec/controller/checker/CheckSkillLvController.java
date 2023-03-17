package jp.co.muratec.controller.checker;

import java.util.List;

import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import jp.co.muratec.domain.checker.CheckSkillLv.APIResult.*;
import jp.co.muratec.domain.options.APIResult.*;
import jp.co.muratec.service.checker.CheckSkillLvService;
import jp.co.muratec.service.checker.DataExportService;
import jp.co.muratec.service.options.BelongOptionsService;
import jp.co.muratec.service.options.SkillOptionsService;
import lombok.AllArgsConstructor;
import lombok.Data;

/** 繧ｹ繧ｭ繝ｫ繝ｬ繝吶Ν遒ｺ隱咲判髱｢ */
@Api(tags = {"#繧ｹ繧ｭ繝ｫ繝ｬ繝吶Ν遒ｺ隱�"}, description = " ")
@RestController
public class CheckSkillLvController {

    @Autowired
	private SkillOptionsService skillOptionsService;
    @Autowired
	private BelongOptionsService belongOptionsService;
    @Autowired
	private CheckSkillLvService checkSkillLvService;

    @Autowired
	private DataExportService DataExportService;

	//Options逕ｻ髱｢陦ｨ遉ｺ逕ｨ繝�繝ｼ繧ｿ
	@Data
	@AllArgsConstructor
	class OptionsListResponse{
		List<OptionsListDomain> departmentList;
		List<OptionsList2Domain> officeList;
		List<OptionsList2Domain> busyoList;
		List<OptionsListDomain> workList;
		List<OptionsListDomain> classList;
        List<OptionsListDomain> modelList;
        List<OptionsListDomain> lcList;
        List<OptionsListDomain> years;
	}
	@ApiOperation(
		value = "繝励Ν繝�繧ｦ繝ｳ繝｡繝九Η繝ｼ繝�繝ｼ繧ｿ蜿門ｾ�", 
		notes = "讀懃ｴ｢譚｡莉ｶ縺ｫ菴ｿ逕ｨ縺吶ｋ繝励Ν繝�繧ｦ繝ｳ繝｡繝九Η繝ｼ繝�繝ｼ繧ｿ繧貞叙蠕励＠縺ｾ縺吶��",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/checker/skillLv/getOptions")
	ResponseEntity<OptionsListResponse> getOptions(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new OptionsListResponse(
				belongOptionsService.getDepartment(lang),
				belongOptionsService.getJigyosyo2(lang),
				belongOptionsService.getBusyo2(lang),
				skillOptionsService.getWork(lang),
				skillOptionsService.getClass(lang),
				skillOptionsService.getModel(lang),
				skillOptionsService.getLC(lang),
				skillOptionsService.getYears()
			)
		);
	}

	@Data
	@AllArgsConstructor
	class CheckSkillResultResponse{
		List<CheckSkillLvResultDomain> result;
	}
	@ApiOperation(
		value = "讀懃ｴ｢邨先棡繝�繝ｼ繧ｿ蜿門ｾ�", 
		notes = "讀懃ｴ｢譚｡莉ｶ縺ｫ蜷郁�ｴ縺吶ｋ繧ｹ繧ｭ繝ｫ繝ｬ繝吶Ν遒ｺ隱阪ョ繝ｼ繧ｿ縺ｮ荳�隕ｧ繧貞叙蠕励＠縺ｾ縺吶��" +
				"縲心TEP2縲大��驛ｨ蜃ｦ逅�螟画峩�ｼ亥ｯｾ雎｡諡�轤ｹ驛ｨ鄂ｲ縺瑚ｨｭ螳壹＆繧後※縺�繧九せ繧ｭ繝ｫ鬆�逶ｮ縺ｯ繝ｬ繝吶Ν險育ｮ励�ｮ蟇ｾ雎｡縺九ｉ髯､螟悶☆繧九ｈ縺�縺ｫ�ｼ�",
        tags = {"!!STEP2"}
	)
	@GetMapping("/api/checker/skillLv/search")
	ResponseEntity<CheckSkillResultResponse> search(
		@RequestParam("lang") String lang,
		@RequestParam(name="classCode", required=false) Integer classCode,
		@RequestParam(name="modelCode", required=false) Integer modelCode,
		@RequestParam(name="employeeCode", required=false) String employeeCode,
		@RequestParam(name="employeeName", required=false) String employeeName,
		@RequestParam(name="departmentCode", required=false) String departmentCode,
		@RequestParam(name="officeId", required=false) String officeId,
		@RequestParam(name="busyoNo", required=false) Integer busyoNo,
		@RequestParam(name="level", required=false) Integer level,
		@RequestParam(name="lcCode", required = false) Integer lcCode,
		@RequestParam(name="year", required = false) String year
	) throws Exception{
		return ResponseEntity.ok(
			new CheckSkillResultResponse(
				checkSkillLvService.Search(
					lang, 
					classCode, 
					modelCode,
					employeeCode, 
					employeeName, 
					busyoNo, 
					departmentCode, 
					officeId, 
					level,
					lcCode,
					year
				)
			)
		);
	}




    @Data
    @AllArgsConstructor
    class ExportResponse{
        String filename;
    }
    //繧ｨ繧ｯ繧ｹ繝昴�ｼ繝�
	@ApiOperation(
		value = "蜈ｨ繝�繝ｼ繧ｿ繧ｨ繧ｯ繧ｹ繝昴�ｼ繝�", 
		notes = "荳玖ｨ倥ョ繝ｼ繧ｿ繧呈戟縺､csv繝輔ぃ繧､繝ｫ繧呈�ｼ邏阪＠縺毟ip繝輔ぃ繧､繝ｫ繧偵�？ttpServletResponse縺ｫ繧ｻ繝�繝医＠縺ｦ霑斐＠縺ｾ縺吶��<br>" +
				"繝ｻ繧ｹ繧ｭ繝ｫ繝ｬ繝吶Ν遒ｺ隱阪ョ繝ｼ繧ｿ�ｼ亥ｽ灘ｹｴ蠎ｦ�ｼ�<br>" +
				"繝ｻ遉ｾ蜩｡繝槭せ繧ｿ繝�繝ｼ繧ｿ<br>" +
				"繝ｻ諡�轤ｹ驛ｨ鄂ｲ繝槭せ繧ｿ(繝�繧ｭ繧ｹ繝医�ｯ險�隱櫁ｨｭ螳壻ｾ晏ｭ�)<br>" +
				"繝ｻ讖溽ｨｮ繝槭せ繧ｿ(繝�繧ｭ繧ｹ繝医�ｯ險�隱櫁ｨｭ螳壻ｾ晏ｭ�)<br>" +
				"繝ｻ繧ｹ繧ｭ繝ｫ繝槭せ繧ｿ(繝�繧ｭ繧ｹ繝医�ｯ險�隱櫁ｨｭ螳壻ｾ晏ｭ�)<br>" +
				"縲心TEP2.5縲� 繝輔ぃ繧､繝ｫ蜃ｺ蜉帛ｽ｢蠑上ｒxlsx竊�(csv+zip)縺ｨ縺励�√せ繧ｭ繝ｫ鬆�逶ｮ繝槭せ繧ｿ縺ｮ繝輔Λ繧ｰ(=繧ｹ繧ｭ繝ｫ蟇ｾ雎｡諡�轤ｹ驛ｨ鄂ｲ)繧偵き繝ｳ繝槫玄蛻�繧翫〒蜈ｨ蜃ｺ蜉帙↓螟画峩<br>" +
				"縲心TEP2縲� 繧ｹ繧ｭ繝ｫ鬆�逶ｮ繝槭せ繧ｿ繧ｷ繝ｼ繝医�ｮ蜃ｺ蜉帛��螳ｹ縺ｫ縲√�槭ル繝･繧｢繝ｫ莉ｶ謨ｰ縺翫ｈ縺ｳ繝輔Λ繧ｰ(=繧ｹ繧ｭ繝ｫ蟇ｾ雎｡諡�轤ｹ驛ｨ鄂ｲ)諠�蝣ｱ繧定ｿｽ蜉�",
		tags = {"!!STEP2.5", "繝輔ぃ繧､繝ｫ蜈･蜃ｺ蜉�"}
	)
    //*
    @PostMapping("/api/checker/skillLv/export")
    public void export_allzip(
        HttpServletResponse response,
        @RequestParam(name="lang") String lang,
        @RequestParam(name="classCode", required=false) String classCode,
        @RequestParam(name="lcCode", required=false) String lcCode,
        @RequestParam(name="modelCode", required=false) String modelCode,
        @RequestParam(name="employeeCode", required=false) String employeeCode,
        @RequestParam(name="employeeName", required=false) String employeeName,
        @RequestParam(name="busyoNo", required=false) String busyoNo,
        @RequestParam(name="departmentCode", required=false) String departmentCode,
        @RequestParam(name="officeId", required=false) String officeId,
        @RequestParam(name="lv", required=false) String lv,
        @RequestParam(name="year", required=false) String year
    ) throws Exception {
        DataExportService.exportAll(
            response, 
            lang,
            classCode,
            lcCode,
            modelCode,
            employeeCode,
            employeeName,
            busyoNo,
            departmentCode,
            officeId,
            lv,
            year
        );
    }

}
