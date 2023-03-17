package jp.co.muratec.domain.skillEdit.APIResult;

import lombok.Data;
import java.util.List;

/**
 * 画面表示時の表示データ
 * 個人スキル入力画面内での変更操作を行うことで変化する要素を、こちらに格納
 */
@Data
public class SkillEditModifyDomain {
	public StatusDomain status;
	public LevelInfoDomain levelInfo = new LevelInfoDomain();
	public List<SkillEditDataDomain> skillEditData;
}
