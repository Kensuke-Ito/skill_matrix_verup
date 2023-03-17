package jp.co.muratec.app;

import javax.servlet.http.HttpServletRequest;

import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import jp.co.muratec.framework.login.AbstLoginResponse;
import jp.co.muratec.framework.login.LoginService;

/**
 * 独自ログイン処理サービス
 *　　ログイン画面のフォーム値を用いて、ログイン認証処理を実装します。
 */
@Service
@Transactional
public class CustomLoginService implements LoginService{

	@Override
	public AbstLoginResponse login(HttpServletRequest request) throws UsernameNotFoundException {
		// サンプルでは、認証は常にOKとする。
		String userid = request.getParameterMap().get("userid")[0];
		String uh = request.getParameterMap().get("uh")[0];
		String password = request.getParameterMap().get("userid")[0];
		
		// 本来は認証処理を実装する。
		if (StringUtils.isEmpty(userid)) {
			throw new UsernameNotFoundException("認証失敗");
		}
		
		// 定義したログインレスポンスを認証情報を設定し、返却する。
		CustomLoginResponse res = new CustomLoginResponse();
		CustomAuthenticatedPrincipal auth = new CustomAuthenticatedPrincipal();
		auth.setUserId(userid);
		auth.setHashValue(uh);
		res.setLogin(true);
		res.setAuth(auth);
		
		return res;
	}

}
