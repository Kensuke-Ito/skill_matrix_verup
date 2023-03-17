package jp.co.muratec.service.dialogs;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.dialogs.lc.LcDomain;
import jp.co.muratec.domain.manage.Column.LcKikaiDomain;
import jp.co.muratec.mapper.dialogs.LcDialogMapper;
import jp.co.muratec.service.ServiceBase;

@Service
@Transactional
public class LcDialogService extends ServiceBase{
	@Autowired
	LcDialogMapper mapper;


	public List<LcDomain> getLCs(String lcCon) throws Exception {
		return mapper.getLCs(lcCon);
	}

	public  List<LcKikaiDomain> lcSettingList() throws Exception {
		return mapper.lcSettingList();
	}

}
