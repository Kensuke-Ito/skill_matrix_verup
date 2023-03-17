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
import jp.co.muratec.domain.manage.Level.APIResult.LevelListDomain;
import jp.co.muratec.controller.manage.SkillController.SkillDetailResponse;
import jp.co.muratec.domain.manage.Level.APIParam.DeleteLevelParamDomain;
import jp.co.muratec.domain.manage.Level.APIParam.InsertLevelParamDomain;
import jp.co.muratec.domain.manage.Level.APIParam.UpdateLevelParamDomain;
import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import jp.co.muratec.service.manage.LevelService;
import jp.co.muratec.service.options.SkillOptionsService;
import lombok.AllArgsConstructor;
import lombok.Data;

@Api(tags = {"#管理用マスタ", "#レベルマスタ"}, description = " ")
@RestController
public class LevelController {
	
    @Autowired
	private LevelService levelService;
    @Autowired
	private SkillOptionsService skillOptionsService;
	
	//Options画面表示用データ
	@Data
	@AllArgsConstructor
	class OptionsListResponse{
		List<OptionsListDomain> modelList;
		List<OptionsListDomain> workList;
	}
	@ApiOperation(
		value = "プルダウンメニューデータ取得", 
		notes = "検索条件に使用するプルダウンメニューデータを取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/level/getOptions")
	ResponseEntity<OptionsListResponse> getOptions(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new OptionsListResponse(
				skillOptionsService.getModel(lang),
				skillOptionsService.getWork(lang)
			)
		);
	}
	
	//レベル検索結果画面表示用データ
	@Data
	@AllArgsConstructor
	class LevelListResponse{
		List<LevelListDomain> LevelList;
	}
	//レベル検索結果取得
	@ApiOperation(
		value = "検索結果データ取得", 
		notes = "検索条件に合致するレベル設定データの一覧を取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/level/getList")
	ResponseEntity<LevelListResponse> getLevelList(
        @RequestParam(name = "modelCode", required = false) String modelCode,
        @RequestParam(name = "workCode", required = false) String workCode,
        @RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new LevelListResponse(
				levelService.getLevelList(
					modelCode, 
					workCode, 
					lang
				)
			)
		);
	}
		
	//////////レベル詳細 取得//////////
	//現状、表示情報は全て検索結果の情報の流用で賄えるため詳細表示APIは廃止
	
	//レベル追加
	@ApiOperation(
		value = "レベル設定追加", 
		notes = "右ペインで編集した内容のレベル設定を新規追加します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/level/insert")
	void insertLevel(
		@RequestBody InsertLevelParamDomain param
	) throws Exception{
		levelService.insertLevel(param);
	}
	
	//レベル更新
	@ApiOperation(
		value = "レベル設定更新", 
		notes = "右ペインで編集した内容のレベル設定を上書き更新します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/level/update")
	void updateLevel(
		@RequestBody UpdateLevelParamDomain param
	) throws Exception
	{
		levelService.updateLevel(param);
	}
	
	@ApiOperation(
			value = "レベル設定更新", 
			notes = "右ペインで編集した内容のレベル設定を上書き更新します。",
	        tags = {"!STEP1", "データベース更新"}
		)
		@PostMapping("/api/manage/level/checkRequired")
	ResponseEntity<Long> checkRequired(
			@RequestBody UpdateLevelParamDomain param
		) throws Exception
		{
		return ResponseEntity.ok(new Long(
			 levelService.checkRequired(param)
			 ));
		}
	//レベル更新
	@ApiOperation(
		value = "レベル設定削除", 
		notes = "右ペインで編集した内容のレベル設定を論理削除します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/level/delete")
	void deleteLevel(
		@RequestBody DeleteLevelParamDomain param
	) throws Exception{
		levelService.deleteLevel(param);
	}
	
}