package jp.co.muratec.domain.importExcel;
import lombok.Data;

@Data
public class ErrorDataDomain {
	private String messageError;
	private Integer rowError;
	private String columnName;
	private String extraText;
}
