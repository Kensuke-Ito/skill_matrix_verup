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
import jp.co.muratec.common.domain.ApiResponse;
import jp.co.muratec.domain.manage.Column.APIParam.DeleteColumnParamDomain;
import jp.co.muratec.domain.manage.Column.APIParam.InsertColumnParamDomain;
import jp.co.muratec.domain.manage.Column.APIParam.UpdateColumnParamDomain;
import jp.co.muratec.domain.manage.Column.APIResult.ColumnDetailDomain;
import jp.co.muratec.domain.manage.Column.APIResult.ColumnListDomain;
import jp.co.muratec.service.manage.ColumnService;
import lombok.AllArgsConstructor;
import lombok.Data;

@Api(tags = {"#管理用マスタ"}, description = " ")
@RestController
public class ColumnController {
	//現状、各詳細表示用情報(右ペイン表示情報)は全て検索結果の情報の流用で賄えるため詳細表示APIは廃止


    @Autowired
	private ColumnService columnService;
	
	@Data
	@AllArgsConstructor
	class ColumnListResponse{
		List<ColumnListDomain> columnList;
	}
	
	@Data
	@AllArgsConstructor
	class ColumnDetailResponse{
		ColumnDetailDomain columnDetail;
	}
	
	//------------------Department------------------------
	
	@ApiOperation(
		value = "検索結果データ取得", 
		notes = "検索条件に合致する部門設定データの一覧を取得します。",
        tags = {"!STEP1", "#カラムマスタ(部門)"}
	)
	@GetMapping("/api/manage/column/department/getList")
	ResponseEntity<ColumnListResponse> getDepartmentList(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnListResponse(
				columnService.getDepartmentList(
					lang
				)
			)
		);
	}

	@ApiOperation(
		value = "部門詳細取得", 
		notes = "中央グリッドで選択した部門の詳細情報(右ペイン用情報)を取得します。",
        tags = {"!STEP1", "#カラムマスタ(部門)"}
	)
	@GetMapping("/api/manage/column/department/getDetail")
	ResponseEntity<ColumnDetailResponse> getDepartmentDetail(
		@RequestParam("columnCode") String columnCode
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnDetailResponse(
				columnService.getDepartmentDetail(
					columnCode
				)
			)
		);
	}

	@ApiOperation(
		value = "部門設定追加", 
		notes = "右ペインで編集した内容の部門設定を新規追加します。",
        tags = {"!STEP1", "#カラムマスタ(部門)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/department/insert")
	void insertDepartment(
		@RequestBody InsertColumnParamDomain param
	) throws Exception{
		columnService.insertDepartment(param);
	}

	@ApiOperation(
		value = "部門設定更新", 
		notes = "右ペインで編集した内容の部門設定を上書き更新します。",
        tags = {"!STEP1", "#カラムマスタ(部門)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/department/update")
	void updateDepartment(
		@RequestBody UpdateColumnParamDomain param
	) throws Exception{
		columnService.updateDepartment(param);
	}

	@ApiOperation(
		value = "部門設定削除", 
		notes = "右ペインで編集した内容の部門設定を論理削除します。",
        tags = {"!STEP1", "#カラムマスタ(部門)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/department/delete")
	void deleteDepartment(
		@RequestBody DeleteColumnParamDomain param
	) throws Exception{
		columnService.deleteDepartment(param);
	}
	
	//------------------LC------------------------
	
	@ApiOperation(
		value = "LC検索結果データ取得", 
		notes = "検索条件に合致するLC設定データの一覧を取得します。",
        tags = {"!STEP1", "#カラムマスタ(LC)"}
	)
	@GetMapping("/api/manage/column/lc/getList")
	ResponseEntity<ColumnListResponse> getLCList(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnListResponse(
				columnService.getLCList(
					lang
				)
			)
		);
	}
	
	@ApiOperation(
		value = "LC詳細取得", 
		notes = "中央グリッドで選択したのLC詳細情報(右ペイン用情報)を取得します。",
        tags = {"!STEP1", "#カラムマスタ(LC)"}
	)
	@GetMapping("/api/manage/column/lc/getDetail")
	ResponseEntity<ColumnDetailResponse> getLCDetail(
		@RequestParam("columnCode") String columnCode
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnDetailResponse(
				columnService.getLCDetail(
					columnCode
				)
			)
		);
	}
	
	@ApiOperation(
		value = "LC設定追加", 
		notes = "右ペインで編集した内容のLC設定を新規追加します。",
        tags = {"!STEP1", "#カラムマスタ(LC)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/lc/insert")
	void insertLC(
		@RequestBody InsertColumnParamDomain param
	) throws Exception{
		columnService.insertLC(param);
	}
	
	@ApiOperation(
		value = "LC設定更新", 
		notes = "右ペインで編集した内容のLC設定を上書き更新します。",
        tags = {"!STEP1", "#カラムマスタ(LC)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/lc/update")
	void updateLC(
		@RequestBody UpdateColumnParamDomain param
	) throws Exception{
		columnService.updateLC(param);
	}
	
	@ApiOperation(
		value = "LC設定削除", 
		notes = "右ペインで編集した内容のLC設定を論理削除します。",
        tags = {"!STEP1", "#カラムマスタ(LC)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/lc/delete")
	void deleteLC(
		@RequestBody DeleteColumnParamDomain param
	) throws Exception{
		columnService.deleteLC(param);
	}

	//------------------Class------------------------
	
	@ApiOperation(
		value = "分類検索結果データ取得", 
		notes = "検索条件に合致する分類設定データの一覧を取得します。",
        tags = {"!STEP1", "#カラムマスタ(分類)"}
	)
	@GetMapping("/api/manage/column/class/getList")
	ResponseEntity<ColumnListResponse> getClassList(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnListResponse(
				columnService.getClassList(
					lang
				)
			)
		);
	}
	
	@ApiOperation(
		value = "分類詳細取得", 
		notes = "中央グリッドで選択したの分類詳細情報(右ペイン用情報)を取得します。",
        tags = {"!STEP1", "#カラムマスタ(分類)"}
	)
	@GetMapping("/api/manage/column/class/getDetail")
	ResponseEntity<ColumnDetailResponse> getClassDetail(
		@RequestParam("columnCode") String columnCode
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnDetailResponse(
				columnService.getClassDetail(
					columnCode
				)
			)
		);
	}
	
	@ApiOperation(
		value = "分類設定追加", 
		notes = "右ペインで編集した内容の分類設定を新規追加します。",
        tags = {"!STEP1", "#カラムマスタ(分類)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/class/insert")
	void insertClass(
		@RequestBody InsertColumnParamDomain param
	) throws Exception{
		columnService.insertClass(param);
	}
	
	@ApiOperation(
		value = "分類設定更新", 
		notes = "右ペインで編集した内容の分類設定を上書き更新します。",
        tags = {"!STEP1", "#カラムマスタ(分類)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/class/update")
	void updateClass(
		@RequestBody UpdateColumnParamDomain param
	) throws Exception{
		columnService.updateClass(param);
	}
	
	@ApiOperation(
		value = "分類設定削除", 
		notes = "右ペインで編集した内容の分類設定を論理削除します。",
        tags = {"!STEP1", "#カラムマスタ(分類)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/class/delete")
	void deleteClass(
		@RequestBody DeleteColumnParamDomain param
	) throws Exception{
		columnService.deleteClass(param);
	}
	
	//------------------Model------------------------
	
	@ApiOperation(
		value = "機種検索結果データ取得", 
		notes = "検索条件に合致する機種設定データの一覧を取得します。",
        tags = {"!STEP1", "#カラムマスタ(機種)"}
	)
	@GetMapping("/api/manage/column/model/getList")
	ResponseEntity<ColumnListResponse> getModelList(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnListResponse(
				columnService.getModelList(
					lang
				)
			)
		);
	}
	
	@ApiOperation(
		value = "機種詳細取得", 
		notes = "中央グリッドで選択したの機種詳細情報(右ペイン用情報)を取得します。",
        tags = {"!STEP1", "#カラムマスタ(機種)"}
	)
	@GetMapping("/api/manage/column/model/getDetail")
	ResponseEntity<ColumnDetailResponse> getModelDetail(
		@RequestParam("columnCode") String columnCode
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnDetailResponse(
				columnService.getModelDetail(
					columnCode
				)
			)
		);
	}
	
	@ApiOperation(
		value = "機種設定追加", 
		notes = "右ペインで編集した内容の機種設定を新規追加します。",
        tags = {"!STEP1", "#カラムマスタ(機種)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/model/insert")
	void insertModel(
		@RequestBody InsertColumnParamDomain param
	) throws Exception{
		columnService.insertModel(param);
	}
	
	@ApiOperation(
		value = "機種設定更新", 
		notes = "右ペインで編集した内容の機種設定を上書き更新します。",
        tags = {"!STEP1", "#カラムマスタ(機種)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/model/update")
	void updateModel(
		@RequestBody UpdateColumnParamDomain param
	) throws Exception{
		columnService.updateModel(param);
	}
	
	@ApiOperation(
		value = "機種設定削除", 
		notes = "右ペインで編集した内容の機種設定を論理削除します。",
        tags = {"!STEP1", "#カラムマスタ(機種)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/model/delete")
	void deleteModel(
		@RequestBody DeleteColumnParamDomain param
	) throws Exception{
		columnService.deleteModel(param);
	}
	
	//------------------Work------------------------
	
	@ApiOperation(
		value = "作業検索結果データ取得", 
		notes = "検索条件に合致する作業設定データの一覧を取得します。",
        tags = {"!STEP1", "#カラムマスタ(作業)"}
	)
	@GetMapping("/api/manage/column/work/getList")
	ResponseEntity<ColumnListResponse> getWorkList(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnListResponse(
				columnService.getWorkList(
					lang
				)
			)
		);
	}
	
	@ApiOperation(
		value = "作業詳細取得", 
		notes = "中央グリッドで選択したの作業詳細情報(右ペイン用情報)を取得します。",
        tags = {"!STEP1", "#カラムマスタ(作業)"}
	)
	@GetMapping("/api/manage/column/work/getDetail")
	ResponseEntity<ColumnDetailResponse> getWorkDetail(
		@RequestParam("columnCode") String columnCode
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnDetailResponse(
				columnService.getWorkDetail(
					columnCode
				)
			)
		);
	}
	
	@ApiOperation(
		value = "作業設定追加", 
		notes = "右ペインで編集した内容の作業設定を新規追加します。",
        tags = {"!STEP1", "#カラムマスタ(作業)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/work/insert")
	void insertWork(
		@RequestBody InsertColumnParamDomain param
	) throws Exception{
		columnService.insertWork(param);
	}
	
	@ApiOperation(
		value = "作業設定更新", 
		notes = "右ペインで編集した内容の作業設定を上書き更新します。",
        tags = {"!STEP1", "#カラムマスタ(作業)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/work/update")
	void updateWork(
		@RequestBody UpdateColumnParamDomain param
	) throws Exception{
		columnService.updateWork(param);
	}
	
	@ApiOperation(
		value = "作業設定削除", 
		notes = "右ペインで編集した内容の作業設定を論理削除します。",
        tags = {"!STEP1", "#カラムマスタ(作業)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/work/delete")
	void deleteWork(
		@RequestBody DeleteColumnParamDomain param
	) throws Exception{
		columnService.deleteWork(param);
	}
	
	//------------------Parts------------------------
	
	@ApiOperation(
		value = "部位検索結果データ取得", 
		notes = "検索条件に合致する部位設定データの一覧を取得します。",
        tags = {"!STEP1", "#カラムマスタ(部位)"}
	)
	@GetMapping("/api/manage/column/parts/getList")
	ResponseEntity<ColumnListResponse> getPartsList(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnListResponse(
				columnService.getPartsList(
					lang
				)
			)
		);
	}
	
	@ApiOperation(
		value = "部位詳細取得", 
		notes = "中央グリッドで選択したの部位詳細情報(右ペイン用情報)を取得します。",
        tags = {"!STEP1", "#カラムマスタ(部位)"}
	)
	@GetMapping("/api/manage/column/parts/getDetail")
	ResponseEntity<ColumnDetailResponse> getPartsDetail(
		@RequestParam("columnCode") String columnCode
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnDetailResponse(
				columnService.getPartsDetail(
					columnCode
				)
			)
		);
	}
	
	@ApiOperation(
		value = "部位設定追加", 
		notes = "右ペインで編集した内容の部位設定を新規追加します。",
        tags = {"!STEP1", "#カラムマスタ(部位)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/parts/insert")
	void insertParts(
		@RequestBody InsertColumnParamDomain param
	) throws Exception{
		columnService.insertParts(param);
	}
	
	@ApiOperation(
		value = "部位設定更新", 
		notes = "右ペインで編集した内容の部位設定を上書き更新します。",
        tags = {"!STEP1", "#カラムマスタ(部位)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/parts/update")
	void updateParts(
		@RequestBody UpdateColumnParamDomain param
	) throws Exception{
		columnService.updateParts(param);
	}
	
	@ApiOperation(
		value = "部位設定削除", 
		notes = "右ペインで編集した内容の部位設定を論理削除します。",
        tags = {"!STEP1", "#カラムマスタ(部位)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/parts/delete")
	void deleteParts(
		@RequestBody DeleteColumnParamDomain param
	) throws Exception{
		columnService.deleteParts(param);
	}

	//------------------CS事業所------------------------

	@ApiOperation(
		value = "CSビジネスオフィスの検索結果データを取得する", 
		notes = "検索条件に一致するCSビジネスオフィスデータのリストを取得します",
        tags = {"STEP7_カラムマスタに事業所を追加", "#カラムマスタ(部位)"}
	)
	@GetMapping("/api/manage/column/CsBusinessOffice/getList")
	ResponseEntity<ColumnListResponse> getCsBusinessOfiiceList(
		@RequestParam("lang") String lang
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnListResponse(
				columnService.getCsBusinessOfiiceList(
					lang
				)
			)
		);
	}

	@ApiOperation(
		value = "Csビジネスオフィスの詳細を取得する", 
		notes = "中央グリッドで選択した CS の詳細情報を取得します (右ペインの情報)",
        tags = {"STEP7_カラムマスタに事業所を追加", "#カラムマスタ(部位)"}
	)
	@GetMapping("/api/manage/column/CsBusinessOffice/getDetail")
	ResponseEntity<ColumnDetailResponse> getCsBusinessOfiiceDetail(
		@RequestParam("columnCode") String columnCode
	) throws Exception{
		return ResponseEntity.ok(
			new ColumnDetailResponse(
				columnService.getCsBusinessOfiiceDetail(
					columnCode
				)
			)
		);
	}

	@ApiOperation(
		value = "CS事業所を追加", 
		notes = "右側のペインで編集した内容に基づいて CS ビジネス オフィスを追加します。",
        tags = {"STEP7_カラムマスタに事業所を追加", "#カラムマスタ(部位)", "データベース更新"}
	)
	@PostMapping("/api/manage/column/CsBusinessOffice/insert")
	ResponseEntity<ApiResponse> insertBusinessOfiice(
		@RequestBody InsertColumnParamDomain param
	) throws Exception{
		ApiResponse res = new ApiResponse();
		String errorCd = columnService.insertBusinessOfiice(param);
		if(errorCd != null){
			res.setErrorCode(errorCd);
		}
		return ResponseEntity.ok(res);
	}

	@ApiOperation(
		value = "CS ビジネス設定を更新します",
		notes = "右ペインで編集した CS ビジネス設定を上書きして更新します。",
		tags = {"STEP7_列マスターにビジネス拠点を追加", "#列マスター (一部)", "データベースを更新"}
	)
	@PostMapping("/api/manage/column/CsBusinessOffice/update")
	ResponseEntity<ApiResponse> updateBusinessOfiice(
		@RequestBody UpdateColumnParamDomain param
	) throws Exception{
		ApiResponse res = new ApiResponse();
		String errorCd = columnService.updateBusinessOfiice(param);
		if(errorCd != null){
			res.setErrorCode(errorCd);
		}
		return ResponseEntity.ok(res);
	}

	@ApiOperation(
	value = "CS ビジネス オフィス設定を削除します",
	notes = "右側のペインで編集した CS ビジネス オフィス設定を論理的に削除します。",
	tags = {"STEP7_列マスターにビジネス拠点を追加", "#ColumnMaster(part)", "データベースを更新します"}
	)
	@PostMapping("/api/manage/column/CsBusinessOffice/delete")
	void deleteBusinessOfiice(
		@RequestBody DeleteColumnParamDomain param
	) throws Exception{
		columnService.deleteBusinessOfiice(param);
	}

}
