package jp.co.muratec.domain.skillEdit.APIResult;

import lombok.Data;
import java.util.List;

import jp.co.muratec.domain.options.APIResult.OptionsListDomain;

/**
 * 画面表示時の初期データ
 * ユーザ変更時にのみ必要になるデータを含む
 */
@Data
public class SkillEditInitialDomain {

	public List<Integer> yearList;
	public List<OptionsListDomain> evalList;
	public UserInfoDomain userInfo;
	
	public List<ModelsDomain> modelList;
}
