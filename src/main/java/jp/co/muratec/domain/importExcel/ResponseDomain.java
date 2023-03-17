package jp.co.muratec.domain.importExcel;

import java.util.ArrayList;
import java.util.List;

import lombok.Data;

@Data
public class ResponseDomain {
	private long Error;
	private long Success;
	
	private List<ErrorDataDomain> errorContentList ;
}
