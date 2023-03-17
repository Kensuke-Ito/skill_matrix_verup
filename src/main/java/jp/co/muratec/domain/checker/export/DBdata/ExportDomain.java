package jp.co.muratec.domain.checker.export.DBdata;

import java.util.StringJoiner;

import org.apache.commons.lang3.StringUtils;

import lombok.Data;

@Data
public abstract class ExportDomain {

	/**
	 * 各メンバ変数をカンマ区切りの文字列として結合します。
	 * @return カンマ区切りの文字列
	 */
	public abstract String toCSV();
	protected String _toCSV(String... args){
		StringJoiner joiner = new StringJoiner("\",\"", "\"", "\"");
		for(String value : args){
			joiner.add(StringUtils.defaultString(value).replace("\"", "\"\""));
		}
		return joiner.toString();
	}
}