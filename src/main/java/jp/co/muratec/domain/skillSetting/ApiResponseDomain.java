package jp.co.muratec.domain.skillSetting;

import java.util.List;

import lombok.Data;

@Data
public class ApiResponseDomain<T> {
	
	private List<T> dataList;
	private T data;
	public String errorCode;
}
