package jp.co.muratec.service.manage;

import org.springframework.beans.factory.annotation.Autowired;

import jp.co.muratec.service.ServiceBase;
import jp.co.muratec.service.common.UserService;

public class BaseManageService extends ServiceBase {

	@Autowired
	protected UserService US;
	
}
