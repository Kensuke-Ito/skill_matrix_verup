package jp.co.muratec.controller.checker;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import io.swagger.annotations.ApiParam;
import jp.co.muratec.domain.checker.CheckTarget.APIResult.CheckTargetResultDomain;
import jp.co.muratec.domain.options.APIResult.*;
import jp.co.muratec.service.checker.CheckTargetService;
import jp.co.muratec.service.options.BelongOptionsService;
import jp.co.muratec.service.options.SkillOptionsService;
import lombok.AllArgsConstructor;
import lombok.Data;

/** 目標設定確認画面 */
@Api(tags = {"#目標設定確認"}, description = " ")
@RestController
public class CheckTargetController{
	
    @Autowired
	private SkillOptionsService skillOptionsService;
    @Autowired
	private BelongOptionsService belongOptionsService;
    @Autowired
	private CheckTargetService checkTargetService;
	
	@Data
	@AllArgsConstructor
	class OptionsListResponse{
		List<OptionsListDomain> departmentList;
		List<OptionsList2Domain> officeList;
		List<OptionsList2Domain> busyoList;
		List<OptionsListDomain> classList;
        List<OptionsListDomain> modelList;
        List<OptionsListDomain> lcList;
	}
	@ApiOperation(
		value = "プルダウンメニューデータ取得", 
		notes = "検索条件に使用するプルダウンメニューデータを取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/checker/target/getOptions")
	ResponseEntity<OptionsListResponse> getOptions(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new OptionsListResponse(
				belongOptionsService.getDepartment(lang),
				belongOptionsService.getJigyosyo2(lang),
				belongOptionsService.getBusyo2(lang),
				skillOptionsService.getClass(lang),
				skillOptionsService.getModel(lang),
				skillOptionsService.getLC(lang)
			)
		);
	}
	
	@Data
	@AllArgsConstructor
	class CheckTargetResultResponse{
		List<CheckTargetResultDomain> result;
	}
	@ApiOperation(
		value = "検索結果データ取得", 
		notes = "検索条件に合致する目標設定確認データの一覧を取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/checker/target/search")
	ResponseEntity<CheckTargetResultResponse> search(
		@RequestParam("lang") String lang,
		@RequestParam(name="classCode", required=false) Integer classCode,
		@RequestParam(name="modelCode", required=false) Integer modelCode,
		@RequestParam(name="employeeCode", required=false) String employeeCode,
		@RequestParam(name="employeeName", required=false) String employeeName,
		@RequestParam(name="evaluatorCode", required=false) String evaluatorCode,
		@RequestParam(name="evaluatorName", required=false) String evaluatorName,
		@RequestParam(name="busyoNo", required=false) Integer busyoNo,
		@RequestParam(name="departmentCode", required=false) String departmentCode,
		@RequestParam(name="officeId", required=false) String officeId,
		@RequestParam(name="lcCode", required=false) String lcCode,
		@ApiParam(value = "完了：1 未完了：0 未指定：-1", required = true) @RequestParam("targetAchived") int targetAchived
	) throws Exception{
		return ResponseEntity.ok(
			new CheckTargetResultResponse(
				checkTargetService.Search(
					lang, 
					classCode, 
					modelCode, 
					employeeCode, 
					employeeName, 
					evaluatorCode, 
					evaluatorName, 
					busyoNo, 
					departmentCode, 
					officeId, 
					targetAchived,
					lcCode
				)
			)
		);
	}
	
	
}