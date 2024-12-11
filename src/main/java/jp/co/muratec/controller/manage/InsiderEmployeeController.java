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
import jp.co.muratec.domain.manage.InsiderEmployee.APIParam.DeleteInsiderEmployeeDomain;
import jp.co.muratec.domain.manage.InsiderEmployee.APIParam.InsertInsiderEmployeeDomain;
import jp.co.muratec.domain.manage.InsiderEmployee.APIParam.UpdateInsiderEmployeeDomain;
import jp.co.muratec.domain.manage.InsiderEmployee.APIResult.InsiderEmployeeListDomain;
import jp.co.muratec.domain.options.APIResult.*;
import jp.co.muratec.service.manage.InsiderEmployeeService;
import jp.co.muratec.service.options.BelongOptionsService;
import lombok.AllArgsConstructor;
import lombok.Data;

@Api(tags = {"#管理用マスタ", "#社員マスタ"}, description = " ")
@RestController
public class InsiderEmployeeController {

    @Autowired
	private InsiderEmployeeService insiderEmployeeService;
    @Autowired
	private BelongOptionsService belongOptionsService;
	
	//Options画面表示用データ
	@Data
	@AllArgsConstructor
	class OptionsListResponse{
		List<OptionsListDomain> departmentList;
		List<OptionsList2Domain> jigyosyoList;
		List<OptionsList2Domain> busyoList;
	}
	@ApiOperation(
		value = "プルダウンメニューデータ取得", 
		notes = "検索条件に使用するプルダウンメニューデータを取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/insiderEmployee/getOptions")
	ResponseEntity<OptionsListResponse> getOptions(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new OptionsListResponse(
				belongOptionsService.getDepartment(lang),
				belongOptionsService.getJigyosyo2(lang),
				belongOptionsService.getBusyo2(lang)
			)
		);
	}
	
	@Data
	@AllArgsConstructor
	class InsiderEmployeeListResponse{
		List<InsiderEmployeeListDomain> InsiderEmployeeList;
	}
	@ApiOperation(
		value = "検索結果データ取得", 
		notes = "検索条件に合致する自社社員データの一覧を取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/insiderEmployee/getList")
	ResponseEntity<InsiderEmployeeListResponse> getInsiderEmployeeList(
		@RequestParam("lang") String lang, 
		@RequestParam(name="employeeCode", required=false) String employeeCode, 
		@RequestParam(name="employeeName", required=false) String employeeName,
		@RequestParam(name="departmentCode", required=false) String departmentCode, 
		@RequestParam(name="officeId", required=false) String officeId, 
		@RequestParam(name="categoryNo2", required=false) Integer categoryNo2,
		@RequestParam(name="categoryNo3", required=false) Integer categoryNo3
	) throws Exception{
		return ResponseEntity.ok(
			new InsiderEmployeeListResponse(
				insiderEmployeeService.getInsiderEmployeeList(
					lang, 
					employeeCode, 
					employeeName, 
					departmentCode,
					officeId, 
					categoryNo2,
					categoryNo3
				)
			)
		);
	}
	
	//////////社員情報 取得//////////
	//現状、表示情報は全て検索結果の情報の流用で賄えるため詳細表示APIは廃止
	
	@ApiOperation(
		value = "社員情報追加", 
		notes = "右ペインで編集した内容の社員情報を新規追加します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/insiderEmployee/insert")
	void insertInsiderEmployee(
		@RequestBody InsertInsiderEmployeeDomain param
	) throws Exception{
		insiderEmployeeService.insertInsiderEmployee(param);
	}
	
	@ApiOperation(
		value = "社員情報更新", 
		notes = "右ペインで編集した内容の社員情報を上書き更新します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/insiderEmployee/update")
	void updateInsiderEmployee(
		@RequestBody UpdateInsiderEmployeeDomain param
	) throws Exception{
		insiderEmployeeService.updateInsiderEmployee(param);
	}
	
	@ApiOperation(
		value = "社員情報削除", 
		notes = "右ペインで編集した内容の社員情報を物理削除します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/insiderEmployee/delete")
	void deleteInsiderEmployee(
		@RequestBody DeleteInsiderEmployeeDomain param
	) throws Exception{
		insiderEmployeeService.deleteInsiderEmployee(param);
	}
	
}
