package jp.co.muratec.domain.exportAndImportSetSkill;

import lombok.Data;

@Data
public class dataRow {
	private String syain;
	private Long skl_cd;
	private Integer init;
	private Integer tgt;
	private Integer rst;
	private Integer trng;
	private Integer vrTrng;
	private String userid;
	private String dytgt;
	private String dyrst;
	private Integer status;
}

