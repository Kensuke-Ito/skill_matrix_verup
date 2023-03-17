package jp.co.muratec.domain.options.APIResult;

import lombok.Data;

/**
 * 親要素のIDを持つクラス
 */
@Data
public class OptionsList2Domain {
	String ID;
	String NAME;
	/** 親要素 */
	String PARENT;
}
