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
import jp.co.muratec.domain.manage.Evaluator.APIParam.DeleteEvaluatorParamDomain;
import jp.co.muratec.domain.manage.Evaluator.APIParam.InsertEvaluatorParamDomain;
import jp.co.muratec.domain.manage.Evaluator.APIParam.UpdateEvaluatorParamDomain;
import jp.co.muratec.domain.manage.Evaluator.APIResult.EvaluatorListDomain;
import jp.co.muratec.domain.options.APIResult.*;
import jp.co.muratec.service.manage.EvaluatorService;
import jp.co.muratec.service.options.BelongOptionsService;
import lombok.AllArgsConstructor;
import lombok.Data;

@Api(tags = {"#管理用マスタ", "#評価者マスタ"}, description = " ")
@RestController
public class EvaluatorController {

    @Autowired
	private EvaluatorService evaluatorService;
    @Autowired
	private BelongOptionsService belongOptionsService;
	
	//Options画面表示用データ
	@Data
	@AllArgsConstructor
	class OptionsListResponse{
		List<OptionsListDomain> departmentList;
		List<OptionsList2Domain> officeList;
		List<OptionsList2Domain> busyoList;
	}
	@ApiOperation(
		value = "プルダウンメニューデータ取得", 
		notes = "検索条件に使用するプルダウンメニューデータを取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/evaluator/getOptions")
	ResponseEntity<OptionsListResponse> getOptions(
		@RequestParam("lang") String lang
	)
	{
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
	class EvaluatorListResponse{
		List<EvaluatorListDomain> EvaluatorList;
	}
	@ApiOperation(
		value = "検索結果データ取得", 
		notes = "検索条件に合致する評価者設定データの一覧を取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/evaluator/getList")
	ResponseEntity<EvaluatorListResponse> getEvaluatorList(
		@RequestParam("lang") String lang,
		@RequestParam(name="evaluatorName", required=false) String evaluatorName,
		@RequestParam(name="departmentCode", required=false) String departmentCode,
		@RequestParam(name="officeId", required=false) String officeId,
		@RequestParam(name="busyoCode", required=false) Integer busyoCode
	) throws Exception{
		return ResponseEntity.ok(
			new EvaluatorListResponse(
				evaluatorService.getEvaluatorList(
					lang, 
					evaluatorName, 
					departmentCode, 
					officeId, 
					busyoCode
				)
			)
		);
	}
	
	//////////評価者社員情報 取得//////////
	//現状、表示情報は全て検索結果の情報の流用で賄えるため詳細表示APIは廃止
	
	
	@Data
	@AllArgsConstructor
	class EvaluatorList{
		List<OptionsListDomain> EvaluatorList;
	}
	@GetMapping("/api/manage/evaluator/get")
	public ResponseEntity<EvaluatorList> getEval(
		@RequestParam(name="busyoCode", required=false) String busyoCode,
		@RequestParam(name = "lang",required = true) String lang
	) throws Exception{
		return ResponseEntity.ok(
			new EvaluatorList(evaluatorService.getEval(busyoCode, lang))
		);
	}

	
	@ApiOperation(
		value = "評価者設定追加", 
		notes = "右ペインで編集した内容の評価者設定を新規追加します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/evaluator/insert")
	void insertEvaluator(
		@RequestBody InsertEvaluatorParamDomain param
	) throws Exception{
		evaluatorService.insertEvaluator(param);
	}
	
	@ApiOperation(
		value = "評価者設定更新", 
		notes = "右ペインで編集した内容の評価者設定を上書き更新します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/evaluator/update")
	void updateEvaluator(
		@RequestBody UpdateEvaluatorParamDomain param
	) throws Exception{
		evaluatorService.updateEvaluator(param);
	}
	
	@ApiOperation(
		value = "評価者設定削除", 
		notes = "右ペインで編集した内容の評価者設定を論理削除します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/evaluator/delete")
	void deleteEvaluator(
		@RequestBody DeleteEvaluatorParamDomain param
	) throws Exception{
		evaluatorService.deleteEvaluator(param);
	}
	
}