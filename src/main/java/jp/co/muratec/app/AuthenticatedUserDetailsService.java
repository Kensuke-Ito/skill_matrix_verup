package jp.co.muratec.app;

import java.util.Collection;
import java.util.HashSet;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.AuthenticationUserDetailsService;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.web.authentication.preauth.PreAuthenticatedAuthenticationToken;
import org.springframework.util.StringUtils;

import jp.co.muratec.common.domain.UserIdDomain;
import jp.co.muratec.mapper.common.LoginCheckMapper;
//import jp.co.muratec.framework.auth.AuthenticatedPrincipal;
import jp.co.muratec.framework.auth.CollaboAdminAuthority;
/**
 * ユーザ情報の取得
 * 入手した認証情報から、ユーザ情報を取得するように実装してください。
 */
public class AuthenticatedUserDetailsService implements 
	AuthenticationUserDetailsService<PreAuthenticatedAuthenticationToken> {

	@Autowired
	private LoginCheckMapper LoginCheckMapper;
	
	@Override
	public UserDetails loadUserDetails(PreAuthenticatedAuthenticationToken token)
			throws UsernameNotFoundException {
		
		// 認証情報からユーザ情報を取得する。
		// ※ ユーザ情報の取得
		CustomAuthenticatedPrincipal principal = (CustomAuthenticatedPrincipal) token.getPrincipal();
		
		if(principal == null || StringUtils.isEmpty(principal.getUserId()) || StringUtils.isEmpty(principal.getHashValue())) {
			throw new UsernameNotFoundException("User Not Found");
		}
		
		
		// 実際の実装では、データベースと連携し、ユーザ情報を取得することになると思います。
		// 例） 認証情報のハッシュ値、ユーザIDなどから、ログインテーブル・ユーザマスタを検索し、ユーザ情報と
		//    認証の有効期限切れなどを取得など
		
		// ユーザ情報を設定する。
		// サンプルでは、ユーザ名と権限のみ設定
		// org.springframework.security.core.userdetails.User 
		//  ユーザ名と権限を設定する。※権限は通常CollaboAdminAuthorityを設定してください。
        Collection<GrantedAuthority> authorities =new HashSet<GrantedAuthority>() ;
        authorities.add(new CollaboAdminAuthority());
        
        int userSeq = LoginCheckMapper.getAuthUserSeq(principal.getHashValue());
		
        UserIdDomain userIdDomain = LoginCheckMapper.getUserId(userSeq);
        User user = new User(userIdDomain.getUserId(), "", authorities);
		return user;
		
		// ユーザ情報の詳細設定例
		// ユーザのアカウントに破棄や、ロックの状態がある場合は詳細設定にて設定してください。
//		UserDetails userDetail = User.withUsername("aa") // ユーザ名
//								.password("")
//								.accountExpired(false)    // アカウント破棄
//								.disabled(false)        //  有効無効
//								.accountLocked(false)	//  アカウントロック
//								.authorities(new CollaboAdminAuthority()) // 権限
//								.credentialsExpired(false) // 認証切れ
//								.build();
//		return userDetail;
	}
}
