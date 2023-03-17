package jp.co.muratec.service.exportExcelMaster;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.net.URLEncoder;
import java.util.ArrayList;
import java.util.Base64;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.apache.poi.ss.usermodel.Workbook;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

public class BaseExcelOutput {
	protected final Map<String, String> error;
	{
		Map<String, String> map = new HashMap<>();
		map.put("02", "繝�繝ｼ繧ｿ隱ｭ縺ｿ蜿悶ｊ繧ｨ繝ｩ繝ｼ");
		map.put("03", "Json繝輔か繝ｼ繝槭ャ繝医お繝ｩ繝ｼ");
		map.put("04", "Excel譖ｸ縺崎ｾｼ縺ｿ繧ｨ繝ｩ繝ｼ");
		map.put("05", "繝�繝ｼ繧ｿ譛ｪ險ｭ螳壹お繝ｩ繝ｼ");
		map.put("06", "蛻玲焚荳堺ｸ�閾ｴ繧ｨ繝ｩ繝ｼ");
		map.put("99", "萓句､悶お繝ｩ繝ｼ");
		error = Collections.unmodifiableMap(map);
	};
	
	/**
	 * 繝ｬ繧ｹ繝昴Φ繧ｹ逕ｨ繧ｯ繝ｩ繧ｹ(繧ｨ繝ｩ繝ｼ縺ｪ縺�)
	 * @author T.Nakagawa
	 *
	 */
	@Data
	@NoArgsConstructor
	@EqualsAndHashCode(callSuper=false)
	protected class ResExcel {String fileElement = "";
	
	 };
	
	/**
	 * 繧ｨ繝ｩ繝ｼ諠�蝣ｱ繧ｯ繝ｩ繧ｹ
	 * @author T.Nakagawa
	 *
	 */
	@Data
	@AllArgsConstructor
	@EqualsAndHashCode(callSuper=false)
	protected class ErrorInfo{private String errorCode = ""; private String message = "";};
	
	/**
	 * 繝ｬ繧ｹ繝昴Φ繧ｹ逕ｨ繧ｯ繝ｩ繧ｹ�ｼ医お繝ｩ繝ｼ譛峨ｊ�ｼ�
	 * @author T.Nakagawa
	 *
	 */
	@Data
	@NoArgsConstructor
	@AllArgsConstructor
	@EqualsAndHashCode(callSuper=false)
	protected class ResErrorExcel extends ResExcel {
		private List<ErrorInfo> errors = new ArrayList<ErrorInfo>();
	};
	
	/**
	 * 繝ｪ繧ｯ繧ｨ繧ｹ繝育畑繧ｯ繝ｩ繧ｹ
	 * @author T.Nakagawa
	 *
	 */
	@Data
	@NoArgsConstructor
	protected static class ReqExcel {
		// 繝輔ぅ繝ｼ繝ｫ繝牙ｮ夂ｾｩ
		private List<String> header = new ArrayList<String>();	// 繝倥ャ繝�繝ｼ諠�蝣ｱ
		private List<List<String>> outputData = new ArrayList<List<String>>();	// 蜃ｺ蜉帛ｯｾ雎｡繝�繝ｼ繧ｿ
	}
	
	/**
	 * Excel證怜捷蛹�
	 * @param book 蜃ｺ蜉妣xcel
	 * @return 證怜捷蛹匁枚蟄怜��
	 * @throws IOException
	 */
	protected final String excelConvert(Workbook book) throws IOException {
		// Excel繧偵Γ繝｢繝ｪ荳翫↓菫晏ｭ倥＠縲∵囓蜿ｷ蛹�
		ByteArrayOutputStream out = new ByteArrayOutputStream();
		book.write(out);
		String res = Base64.getEncoder().encodeToString(out.toByteArray());
		res = URLEncoder.encode(res, "UTF-8");
		out.close();
		book.close();
		
		return res;
		
	}
}
