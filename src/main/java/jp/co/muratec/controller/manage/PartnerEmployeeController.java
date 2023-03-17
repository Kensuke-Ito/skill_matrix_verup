package jp.co.muratec.controller.manage;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import jp.co.muratec.domain.manage.PartnerEmployee.APIParam.DeletePartnerEmployeeDomain;
import jp.co.muratec.domain.manage.PartnerEmployee.APIParam.InsertPartnerEmployeeDomain;
import jp.co.muratec.domain.manage.PartnerEmployee.APIParam.UpdatePartnerEmployeeDomain;
import jp.co.muratec.domain.manage.PartnerEmployee.APIResult.PartnerEmployeeListDomain;
import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import jp.co.muratec.service.manage.PartnerEmployeeService;
import jp.co.muratec.service.options.BelongOptionsService;
import lombok.AllArgsConstructor;
import lombok.Data;

@Api(tags = {"#管理用マスタ", "#協力会社社員マスタ"}, description = " ")
@RestController
public class PartnerEmployeeController {
	
    @Autowired
	private PartnerEmployeeService partnerEmployeeService;
    @Autowired
	private BelongOptionsService belongOptionsService;

	//Options画面表示用データ
	@Data
	@AllArgsConstructor
	class OptionsListResponse{
		List<OptionsListDomain> busyoList;
	}
	@ApiOperation(
		value = "プルダウンメニューデータ取得", 
		notes = "検索条件に使用するプルダウンメニューデータを取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/partnerEmployee/getOptions")
	ResponseEntity<OptionsListResponse> getOptions(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new OptionsListResponse(
				belongOptionsService.getBusyo(lang)
			)
		);
	}
	
	//検索結果画面表示用データ
	@Data
	@AllArgsConstructor
	class PartnerEmployeeListResponse{
		List<PartnerEmployeeListDomain> PartnerEmployeeList;
	}
	@ApiOperation(
		value = "検索結果データ取得", 
		notes = "検索条件に合致する協力会社社員情報の一覧を取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/partnerEmployee/getList")
	ResponseEntity<PartnerEmployeeListResponse> getPartnerEmployeeList(
		@RequestParam("lang") String lang,
		@RequestParam(name="employeeName", required=false) String employeeName,
		@RequestParam(name="employeeCode", required=false) String employeeCode,
		@RequestParam(name="busyoNo", required=false) Integer busyoNo
	) throws Exception{
		return ResponseEntity.ok(
			new PartnerEmployeeListResponse(
				partnerEmployeeService.getPartnerEmployeeList(
					lang, 
					employeeName, 
					employeeCode, 
					busyoNo
				)
			)
		);
	}
	
	//////////協力会社社員情報 取得//////////
	//現状、表示情報は全て検索結果の情報の流用で賄えるため詳細表示APIは廃止
	
	@ApiOperation(
		value = "協力会社社員情報追加", 
		notes = "右ペインで編集した内容の協力会社社員情報を新規追加します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/partnerEmployee/insert")
	void insertPartnerEmployee(
		@RequestBody InsertPartnerEmployeeDomain param
	) throws Exception{
		partnerEmployeeService.insertPartnerEmployee(
			param
		);
	}
	
	@ApiOperation(
		value = "協力会社社情報員更新", 
		notes = "右ペインで編集した内容の協力会社社員情報を上書き更新します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/partnerEmployee/update")
	void updatePartnerEmployee(
		@RequestBody UpdatePartnerEmployeeDomain param
	) throws Exception{
		partnerEmployeeService.updatePartnerEmployee(
			param
		);
	}
	
	@ApiOperation(
		value = "協力会社社員情報削除", 
		notes = "右ペインで編集した内容の協力会社社員情報を物理削除します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/partnerEmployee/delete")
	void deletePartnerEmployee(
		@RequestBody DeletePartnerEmployeeDomain param
	) throws Exception{
		partnerEmployeeService.deletePartnerEmployee(
			param
		);
	}
	
}
