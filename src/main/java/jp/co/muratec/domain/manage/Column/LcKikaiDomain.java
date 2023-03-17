package jp.co.muratec.domain.manage.Column;

import jp.co.muratec.domain.dialogs.lc.LcDomain;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper=false)
public class LcKikaiDomain extends LcDomain {
	private Long mdlCd;
	private String lcNm;
}
