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
import jp.co.muratec.domain.manage.Busyo.APIParam.DeleteBusyoParamDomain;
import jp.co.muratec.domain.manage.Busyo.APIParam.InsertBusyoParamDomain;
import jp.co.muratec.domain.manage.Busyo.APIParam.UpdateBusyoParamDomain;
import jp.co.muratec.domain.manage.Busyo.APIResult.BusyoDetailDomain;
import jp.co.muratec.domain.manage.Busyo.APIResult.BusyoListDomain;
import jp.co.muratec.domain.options.APIResult.*;
import jp.co.muratec.service.manage.BusyoService;
import jp.co.muratec.service.options.BelongOptionsService;
import lombok.AllArgsConstructor;
import lombok.Data;

@Api(tags = {"#管理用マスタ", "#拠点/部署マスタ"}, description = " ")
@RestController
public class BusyoController{

    @Autowired
	private BusyoService busyoService;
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
	@GetMapping("/api/manage/busyo/getOptions")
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
	class BusyoListResponse{
		List<BusyoListDomain> busyoList;
 	}
	@ApiOperation(
		value = "検索結果データ取得", 
		notes = "検索条件に合致する拠点部署設定データの一覧を取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/busyo/getList")
	ResponseEntity<BusyoListResponse> getBusyoList(
		@RequestParam("lang") String lang,
		@RequestParam(name="departmentCode", required=false) String departmentCode,
		@RequestParam(name="officeId", required=false) String officeId,
		@RequestParam(name="busyoId", required=false) String busyoId
	) throws Exception{
		return ResponseEntity.ok(
			new BusyoListResponse(
				busyoService.getBusyoList(
					lang,
					departmentCode,
					officeId,
					busyoId
				)
			)
		);
	}
	
	@Data
	@AllArgsConstructor
	class BusyoDetailResponse{
		BusyoDetailDomain busyoDetail;
	}
	@ApiOperation(
		value = "拠点部署詳細取得", 
		notes = "中央グリッドで選択した拠点部署の詳細情報(右ペイン用情報)を取得します。",
        tags = {"!STEP1"}
	)
	@GetMapping("/api/manage/busyo/getDetail")
	ResponseEntity<BusyoDetailResponse> getBusyoDetail(
		@RequestParam("busyoNo") int busyoNo
	) throws Exception{
		return ResponseEntity.ok(
			new BusyoDetailResponse(
				busyoService.getBusyoDetail(
					busyoNo
				)
			)
		);
	}
	
	@ApiOperation(
		value = "拠点部署設定追加", 
		notes = "右ペインで編集した内容の拠点部署設定を新規追加します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/busyo/insert")
	void insertBusyo(
		@RequestBody InsertBusyoParamDomain param
	) throws Exception{
		busyoService.insertBusyo(param);
	}
	
	@ApiOperation(
		value = "拠点部署設定更新", 
		notes = "右ペインで編集した内容の拠点部署設定を上書き更新します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/busyo/update")
	void updateBusyo(
		@RequestBody UpdateBusyoParamDomain param
	) throws Exception{
		busyoService.updateBusyo(param);
	}
	
	@ApiOperation(
		value = "拠点部署設定削除", 
		notes = "右ペインで編集した内容の拠点部署設定を論理削除します。",
        tags = {"!STEP1", "データベース更新"}
	)
	@PostMapping("/api/manage/busyo/delete")
	void deleteBusyo(
		@RequestBody DeleteBusyoParamDomain param
	) throws Exception{
		busyoService.deleteBusyo(param);
	}
	
}
