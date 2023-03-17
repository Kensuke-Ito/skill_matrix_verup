package jp.co.muratec.domain.skillEdit.APIResult;

import java.util.List;

import jp.co.muratec.domain.skillEdit.IO.ModelInfoDomain;
import jp.co.muratec.domain.skillEdit.IO.UserInfoDomain;
import lombok.Data;

@Data
public class SkillEditDataExportExcel {
	public SkillEditModifyDomain data;
	public ModelInfoDomain modelInfo;
	public UserInfoDomain userInfo;
}
