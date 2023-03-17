package jp.co.muratec.controller.dialogs;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import jp.co.muratec.domain.options.APIResult.*;
import jp.co.muratec.domain.dialogs.EvaledUser.APIResult.EvaledUserResultDomain;
import jp.co.muratec.service.options.BelongOptionsService;
import jp.co.muratec.service.options.StatusOptionsService;
import jp.co.muratec.service.options.SkillOptionsService;
import jp.co.muratec.service.dialogs.EvaledUserService;
import lombok.AllArgsConstructor;
import lombok.Data;

@Api(tags = {"#被評価者検索"}, description = " ")
@RestController
public class EvaledUserController {

    @Autowired
	private EvaledUserService evaledUserService;
    @Autowired
	private StatusOptionsService statusOptionsService;
    @Autowired
	private BelongOptionsService belongOptionsService;
    @Autowired
	private SkillOptionsService skillOptionsService;

	//Options画面表示用データ
	@Data
	@AllArgsConstructor
	class OptionsListResponse{
		List<OptionsListDomain> DepartmentList;
		List<OptionsList2Domain> officeList;
		List<OptionsList2Domain> busyoList;
		List<OptionsListDomain> ModelList;
		List<OptionsListDomain> StatusList;
	}
    @ApiOperation(
        value = "プルダウンデータ取得", 
        notes = "プルダウンメニュー表示用データを取得します。",
        tags = {"!STEP1"}
    )
	@GetMapping("/api/dialogs/evaledUser/getOptions")
	ResponseEntity<OptionsListResponse> getOptions(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new OptionsListResponse(
				belongOptionsService.getDepartment(lang),
				belongOptionsService.getJigyosyo2(lang),
				belongOptionsService.getBusyo2(lang),
				
				skillOptionsService.getModel(lang),
				statusOptionsService.getStatus(lang)
			)
		);
	}
	
	//検索結果データ
	@Data
	@AllArgsConstructor
	class EvaledUserResultResponse{
		List<EvaledUserResultDomain> searchResult;
	}
    @ApiOperation(
        value = "社員検索", 
        notes = "検索条件に一致する社員の一覧を取得します。",
        tags = {"!STEP1"}
    )
	@GetMapping("/api/dialogs/evaledUser/search")
	ResponseEntity<EvaledUserResultResponse> search(
		@RequestParam("lang") String lang,
		@RequestParam(name="departmentCode", required=false) String departmentCode, 
		@RequestParam(name="officeId", required=false) String officeId, 
		@RequestParam(name="busyoNo", required=false) Integer busyoNo,   
		@RequestParam(name="modelCode", required=false) Integer modelCode,   
		@RequestParam(name="employeeCode", required=false) String employeeCode, 
		@RequestParam(name="employeeName", required=false) String employeeName,
		@RequestParam(name="evalUsrid", required=false) String evalUsrid,
		@RequestParam(name="statusCode", required=false) Integer statusCode
	) throws Exception{
		return ResponseEntity.ok(
			new EvaledUserResultResponse(
				evaledUserService.search(
					lang, 
					departmentCode, 
					officeId, 
					busyoNo, 
					modelCode,
					employeeCode, 
					employeeName,
					evalUsrid,
					statusCode
				)
			)
		);
	}
	
	
	
}
