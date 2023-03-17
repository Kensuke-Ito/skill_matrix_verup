package jp.co.muratec.controller.dialogs;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import io.swagger.annotations.ApiParam;
import jp.co.muratec.domain.dialogs.skillTargetBusyo.SkillTargetBusyoDomain;
import jp.co.muratec.domain.options.APIResult.OptionsList2Domain;
import jp.co.muratec.domain.options.APIResult.OptionsListDomain;
import jp.co.muratec.service.dialogs.SkillTargetBusyoService;
import jp.co.muratec.service.options.BelongOptionsService;
import lombok.AllArgsConstructor;
import lombok.Data;

@Api(tags = {"#フラグ(スキル対象拠点部署)設定"}, description = " ")
@RestController
public class SkillTargetBusyoController {

    @Autowired
	private BelongOptionsService belongOptionsService;
    @Autowired
	private SkillTargetBusyoService skillTargetBusyoService;
	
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
		notes = "【STEP2】(新規)検索条件に使用するプルダウンメニューデータを取得します。",
		tags = {"!!STEP2"}
	)
	@GetMapping("/api/checker/skillTargetBusyo/getOptions")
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

	
	//検索結果データ
	@Data
	@AllArgsConstructor
	class SkillTargetBusyoDataResponse{
		List<SkillTargetBusyoDomain> data;
	}
    @ApiOperation(
        value = "スキル対象拠点部署設定_一覧取得", 
        notes = "【STEP2】(新規)検索条件に対応する拠点部署の一覧を取得します。<br>",
        tags = {"!!STEP2"}
    )
	@GetMapping("/api/dialogs/skillTargetBusyo/getList")
	ResponseEntity<SkillTargetBusyoDataResponse> getList(
		@RequestParam(name="departmentCode", required=false) Integer departmentCode,
		@RequestParam(name="officeId", required=false) Integer officeId,
		@RequestParam(name="busyoNo", required=false) Integer busyoNo,
		@RequestParam("skillCode") int skillCode,
		@ApiParam(value = "選択済のみ：1 未選択のみ：0 全て：-1", required = true) @RequestParam("selectedType") int selectedType,
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new SkillTargetBusyoDataResponse(
				skillTargetBusyoService.getList(departmentCode, officeId, busyoNo, skillCode, selectedType, lang)
		));
	}


	
    @ApiOperation(
        value = "スキル対象拠点部署設定_反映", 
        notes = "【STEP2】(新規)チェックボックスの状態(対象に選択/未選択)をDBに反映します。<br>" +
				"SEチェックリストではグリッドデータを返していましたが、いらなさそうなのでカットしています。",
        tags = {"!!STEP2", "データベース更新"}
    )
    @PostMapping("/api/dialogs/skillTargetBusyo/register")
    void RegisterTargetBusyo(
        /* 登録情報 */
        @RequestParam(name = "registerBusyoCodes", required = false) List<Integer> registerBusyoCodes,
        @RequestParam(name = "removeBusyoCodes", required = false) List<Integer> removeBusyoCodes,
		@RequestParam("skillCode") int skillCode,
        @RequestParam("userId") String userId
    ) throws Exception 
    {
		skillTargetBusyoService.register(registerBusyoCodes, removeBusyoCodes, skillCode, userId);
    }


}
