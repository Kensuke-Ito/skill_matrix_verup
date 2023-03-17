package jp.co.muratec.service.common;

import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.common.domain.AuthListDomain;
import jp.co.muratec.common.domain.UserIdDomain;

import jp.co.muratec.mapper.common.LoginCheckMapper;
import jp.co.muratec.mapper.common.UserMapper;

/**
 * 共通チェックServiceクラス
 * ログイン処理に使用するため削除しないこと
 */
@Service
@Transactional
public class UserService {
	
	// logger定義
	Logger logger = LoggerFactory.getLogger(getClass().getName());
	
	@Autowired
	private UserMapper UserMapper;

	@Autowired
	private LoginCheckMapper LoginCheckMapper;
	

	public String getUserName() {			
		return UserMapper.getUserName_to_Seq();
	}

	public String getUserId() {
		// ユーザーID取得
		UserIdDomain useriddomain = LoginCheckMapper.getUserId(LoginCheckMapper.getUserId_to_Seq());
		
		return  useriddomain.getUserId();
	}

    @SuppressWarnings("unchecked")
	public List<String> getAuthList() {		
		List<AuthListDomain> AuthList = LoginCheckMapper.getAuthList(LoginCheckMapper.getUserId_to_Seq());
		
		List<String> AuthIds = new ArrayList();
		for(AuthListDomain item : AuthList){
			AuthIds.add(item.getAuthid());
		}

		return AuthIds;
	}
}