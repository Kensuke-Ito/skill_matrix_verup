package jp.co.muratec.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;

import jp.co.muratec.common.service.LoginCheckService;
import jp.co.muratec.service.common.UserService;

import lombok.AllArgsConstructor;
import lombok.Data;

/**
 * 認証関連Controllerクラス
 * ログイン情報の取得に使用するため、削除しないこと
 */
@RestController
public class AuthController {
	/**************************
	 * Serviceの定義
	 **************************/
	@Autowired
	LoginCheckService commonCheckService;

	@Autowired
	UserService UserService;

	/**************************
	 * レスポンスの定義
	 **************************/
	@Data
	@AllArgsConstructor
	class AuthResponse {
		String username;
		String userid;
		List<String> authids;

	}
	
	/**************************
	 * URIマッピング定義
	 ***************************/
	/**
	 * 権限一覧取得
	 * @param attachmentFileDomain ファイル情報
	 * @return 結果リスト
	 * @throws Exception
	 */
	@RequestMapping(value="/api/auth/info", method=RequestMethod.GET)
	public ResponseEntity<AuthResponse> getAuthList() throws Exception
	{
		return ResponseEntity.ok(new AuthResponse(
									UserService.getUserName(),
									UserService.getUserId(),
									UserService.getAuthList()
									)
								);
	}

}
