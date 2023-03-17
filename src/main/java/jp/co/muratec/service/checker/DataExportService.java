package jp.co.muratec.service.checker;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import io.swagger.models.Path;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.stream.*;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;

import javax.servlet.http.HttpServletResponse;

import java.io.BufferedOutputStream;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.URLEncoder;
import java.nio.charset.Charset;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import org.apache.commons.lang3.StringUtils;

import jp.co.muratec.Util.service.DecodeTextUtil;
import jp.co.muratec.Util.service.FolderFileUtil;
import jp.co.muratec.Util.service.responseDefineUtil;

import jp.co.muratec.mapper.checker.ExportMapper;
import jp.co.muratec.domain.checker.export.DBdata.*;
import jp.co.muratec.domain.checker.export.AchievedCountDomain;
import org.apache.commons.lang3.tuple.*;

import jp.co.muratec.domain.checker.export.FileDataDomain;

@Service
@Transactional(readOnly = true)
public class DataExportService {
    @Autowired
	private ExportMapper ExportMapper;
    
	// logger螳夂ｾｩ
    Logger logger = LoggerFactory.getLogger(getClass().getName());

    @Value("${DataExport.FolderPath}")
    String _FolderPath;
    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧ｩ繝ｫ繝�繝代せ(螟夜Κ險ｭ螳壼�､) */
    String FolderPath(){ return DecodeTextUtil.decodeProperties(_FolderPath);}
    //String FolderPath(){ return _FolderPath;}

    @Value("${DataExport.Filename_zip}")
    String _Filename_zip;
    /** 蜃ｺ蜉孵ip繝輔ぃ繧､繝ｫ蜷咲ｧｰ(螟夜Κ險ｭ螳壼�､) */
    String Filename_zip(){ return DecodeTextUtil.decodeProperties(_Filename_zip);}
    //String Filename_zip(){ return _Filename_zip;}

    @Value("${DataExport.Filename_allData}")
    String _Filename_allData;
    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ蜷咲ｧｰ(蜈ｨ繝�繝ｼ繧ｿ蜃ｺ蜉�)(螟夜Κ險ｭ螳壼�､) */
    String Filename_allData(){ return DecodeTextUtil.decodeProperties(_Filename_allData);}
    //String Filename_allData(){ return _Filename_allData;}

    @Value("${DataExport.Filename_employees}")
    String _Filename_employees;
    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ蜷咲ｧｰ(遉ｾ蜩｡繝槭せ繧ｿ)(螟夜Κ險ｭ螳壼�､) */
    String Filename_employees(){ return DecodeTextUtil.decodeProperties(_Filename_employees);}
    //String Filename_employees(){ return _Filename_employees;}

    @Value("${DataExport.Filename_departments}")
    String _Filename_departments;
    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ蜷咲ｧｰ(諡�轤ｹ繝槭せ繧ｿ)(螟夜Κ險ｭ螳壼�､) */
    String Filename_departments(){ return DecodeTextUtil.decodeProperties(_Filename_departments);}
    //String Filename_departments(){ return _Filename_departments;}

    @Value("${DataExport.Filename_models}")
    String _Filename_models;
    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ蜷咲ｧｰ(讖溽ｨｮ繝槭せ繧ｿ)(螟夜Κ險ｭ螳壼�､) */
    String Filename_models(){ return DecodeTextUtil.decodeProperties(_Filename_models);}
    //String Filename_models(){ return _Filename_models;}

    @Value("${DataExport.Filename_skills}")
    String _Filename_skills;
    /** 蜃ｺ蜉帙ユ繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ蜷咲ｧｰ(繧ｹ繧ｭ繝ｫ鬆�逶ｮ繝槭せ繧ｿ)(螟夜Κ險ｭ螳壼�､) */
    String Filename_skills(){ return DecodeTextUtil.decodeProperties(_Filename_skills);}
    //String Filename_skills(){ return _Filename_skills;}

/*////////////////////////////////////////////////////////////////////////////////////
// �ｼ滂ｼ滂ｼ�
////////////////////////////////////////////////////////////////////////////////////*/

	/**
	 * 逕ｻ髱｢譚｡莉ｶ縺ｫ蟇ｾ蠢懊☆繧九ョ繝ｼ繧ｿ蜿門ｾ�?
     * 繝ｬ繝吶Ν險育ｮ励ｂ縺薙�ｮ荳ｭ縺ｧ陦後▲縺ｦ縺�繧区ｨ｡讒�
     * 繝悶Λ繝�繧ｯ繝懊ャ繧ｯ繧ｹ隕∫ｴ�
	 * @param param 逕ｻ髱｢譚｡莉ｶ繝代Λ繝｡繝ｼ繧ｿ
	 * @return縲�繝ｬ繝吶Ν險育ｮ怜ｾ後�ｮ繝�繝ｼ繧ｿ
	 */
    private List<ExportCheckSkillLvDomain> getExportData_CheckSkillLv(
        String lang,
        String classCode,
        String lcCode,
        String modelCode,
        String employeeCode,
        String employeeName,
        String busyoNo,
        String departmentCode,
        String officeId,
        String lv,
        String year
    ){
		//繝吶�ｼ繧ｹ縺ｫ縺吶ｋ繝�繝ｼ繧ｿ縺ｮ蜿門ｾ�
		List<ExportCheckSkillLvDomain> data = ExportMapper.getExportData_CheckSkillLv(
															departmentCode,
															officeId,
															busyoNo,
															employeeCode,
															employeeName,
															classCode,
															lcCode,
															modelCode,
															lang,
															year
														);
//		List<ExportCheckSkillLvDomain> temp = data.stream().filter(x -> x.WRKCD == null).collect(Collectors.toList());

														
		//繝ｬ繝吶Ν繝槭せ繧ｿ蜿門ｾ�
		List<LvMstDomain> lvMst = ExportMapper.getLvMst();
		//繝ｬ繝吶Ν險育ｮ励↓蠢�隕√↑蛟､(繝ｦ繝ｼ繧ｶ+讖溽ｨｮ+菴懈･ｭ+驕疲�先焚)縺ｮ縺ｿ繧貞叙繧雁�ｺ縺�
		List<AchievedCountDomain> _achievedCount = 
			data.stream()
			.collect(Collectors.groupingBy(record -> 
				new AchievedCountDomain(record.USRID, record.MDLCD, record.WRKCD)
			)).entrySet().stream()
			.map(x -> 
				new AchievedCountDomain(x.getKey().USRID, x.getKey().MDLCD, x.getKey().WRKCD, x.getValue().stream().mapToInt(r -> r.HASSKL).sum())
			).collect(Collectors.toList())
		;

		//繝ｦ繝ｼ繧ｶ+讖溽ｨｮ(蠕後〒險育ｮ怜ｾ後�ｮ繝ｬ繝吶Ν繧貞�･繧後ｋ)
		List<AchievedCountDomain> user_Model_Lv = 
			_achievedCount.stream().collect(Collectors.groupingBy(record -> 
				new AchievedCountDomain(record.USRID, record.MDLCD)
			)).entrySet().stream()
			.map(x -> 
				new AchievedCountDomain(x.getKey().USRID, x.getKey().MDLCD)
			).collect(Collectors.toList())
		;

		//繝ｦ繝ｼ繧ｶ+讖溽ｨｮ縺ｮ繝ｬ繝吶Ν險育ｮ�
		for (AchievedCountDomain r_user_Model_Lv : user_Model_Lv) {
			//縲後Θ繝ｼ繧ｶ+讖溽ｨｮ縲阪↓蟇ｾ蠢懊☆繧九�後Θ繝ｼ繧ｶ+讖溽ｨｮ+菴懈･ｭ+驕疲�先焚縲阪�ｮ謚ｽ蜃ｺ
			List<AchievedCountDomain> user_model_work_count = 
				_achievedCount.stream().filter( r ->
					r.USRID.equals(r_user_Model_Lv.USRID) && r.MDLCD.equals(r_user_Model_Lv.MDLCD) && r.WRKCD != null
				).collect(Collectors.toList())
			;
			//蟇ｾ蠢懊☆繧九Ξ繝吶Ν險育ｮ励�槭せ繧ｿ縺ｮ謚ｽ蜃ｺ
			List<LvMstDomain> _lvMst =
				lvMst.stream()
				.filter( r ->
					user_model_work_count.stream().anyMatch(r2 -> 
						/*r2.WRKCD.equals(r.WRKCD) &&*/ r2.MDLCD.equals(r.MDLCD) 
					)
				).collect(Collectors.toList());

			//譚｡莉ｶ繧呈ｺ�縺溘☆繝ｬ繝吶Ν繧貞叙蠕�
			if(_lvMst.size() > 0){
				List<Pair<String, Integer>> model_lv = 
					_lvMst.stream().filter(r ->
						user_model_work_count.stream()				
						.anyMatch( r2 -> 
							r2.MDLCD.equals(r.MDLCD) && 
							r2.WRKCD.equals(r.WRKCD) && 							
							r.REQNUM <= r2.count
						)
					//菴懈･ｭ蛻･縺ｮ譛�螟ｧ繝ｬ繝吶Ν險育ｮ�
					).collect(Collectors.groupingBy(record -> 
						new LvMstDomain(record.MDLCD, record.WRKCD)
					)
					).entrySet().stream()
					.map(r -> 
						new LvMstDomain(
							r.getKey().MDLCD, 
							r.getKey().WRKCD, 
							r.getValue().stream().mapToInt(r2 -> r2.LV).max().orElse(0)
						)
					//讖溽ｨｮ蛻･縺ｮ譛�菴弱Ξ繝吶Ν險育ｮ暦ｼ� �ｼ� 譛�邨ら噪縺ｫ蠢�隕√↑繝ｬ繝吶Ν蛟､�ｼ�
					).collect(Collectors.groupingBy(record -> 
						record.MDLCD
					)
					).entrySet().stream()
					.map(r -> 
						new ImmutablePair<String, Integer>(
							r.getKey(),
							r.getValue().stream().mapToInt(r2 -> r2.LV).min().orElse(0)
						)
					)
					.collect(Collectors.toList())
				;

				r_user_Model_Lv.level = model_lv.stream().filter(r -> r.getKey().equals(r_user_Model_Lv.MDLCD) ).mapToInt(r -> r.getValue()).min().orElse(0);
			}
		}

		//繝ｬ繝吶Ν繧貞��繝�繝ｼ繧ｿ縺ｫ隧ｰ繧√↑縺翫＠+繝ｬ繝吶Ν譚｡莉ｶ驕ｩ逕ｨ
		data = data.stream().map(r -> {
			r.level = user_Model_Lv.stream().filter(r2 ->
				r.USRID.equals(r2.USRID) &&
				r.MDLCD.equals(r2.MDLCD)
			).mapToInt(r2 -> r2.level).min().orElse(0); //1莉ｶ縺励°縺ｪ縺�縺ｯ縺壹□縺後�∽ｽ輔°縺ｮ髢馴＆縺�縺ｧ隍�謨ｰ莉ｶ縺ｾ縺溘�ｯ0莉ｶ縺ｮ譎ゅ�ｮ蜃ｦ鄂ｮ繧定｡後≧
			return r;
		}).filter(r -> 
			( (lv == null) || (StringUtils.isEmpty(lv)) )
				? true
				: Integer.parseInt(lv) == r.level
		).collect(Collectors.toList());

		return data;
	}


/*////////////////////////////////////////////////////////////////////////////////////
//繧ｨ繧ｯ繧ｹ繝昴�ｼ繝亥�ｦ逅�
////////////////////////////////////////////////////////////////////////////////////*/

    /** 蜈ｨ繝�繝ｼ繧ｿ蜃ｺ蜉帙〒繧ｨ繧ｯ繧ｹ繝昴�ｼ繝医＆繧後ｋzip繝輔ぃ繧､繝ｫ縺ｮ蜿門ｾ� */
	public void exportAll(
        HttpServletResponse response,
        String lang,
        String classCode,
        String lcCode,
        String modelCode,
        String employeeCode,
        String employeeName,
        String busyoNo,
        String departmentCode,
        String officeId,
        String lv,
        String year
	) throws Exception {
//		responseDefineUtil rd = new responseDefineUtil();
//		response = rd.fileResponseDefine(response, Filename_zip(), "binary");

        createZIP(
            response,
            FolderPath(), 
            lang,
            getData(
                lang,
                classCode,
                lcCode,
                modelCode,
                employeeCode,
                employeeName,
                busyoNo,
                departmentCode,
                officeId,
                lv,
                year
            )
        );
	}

	/**
	 * zip縺ｫ譬ｼ邏阪☆繧九ヵ繧｡繧､繝ｫ縺ｮ蜷咲ｧｰ蜿翫�ｳ繝�繝ｼ繧ｿ縺ｮ謖�螳�
	 * @return
	 */
	public List<FileDataDomain> getData(
        String lang,
        String classCode,
        String lcCode,
        String modelCode,
        String employeeCode,
        String employeeName,
        String busyoNo,
        String departmentCode,
        String officeId,
        String lv,
        String year
    ){
		List<FileDataDomain> items = new ArrayList<>();

		//逕ｻ髱｢譚｡莉ｶ縺ｫ蟇ｾ蠢懊☆繧九ョ繝ｼ繧ｿ蜿門ｾ�
		List<ExportCheckSkillLvDomain> data = 
            getExportData_CheckSkillLv(
                lang,
                classCode,
                lcCode,
                modelCode,
                employeeCode,
                employeeName,
                busyoNo,
                departmentCode,
                officeId,
                lv,
                year
            )
        ;
		//繝槭せ繧ｿ邉ｻ繝�繝ｼ繧ｿ縺ｮ蜿門ｾ�
		
		
//		List<SyainMstDomain> syainMst = ExportMapper.getSyainMst();
//		List<BusyoMstDomain> busyoMst = ExportMapper.getBusyoMst(lang);
//		List<ModelMstDomain> modelMst = ExportMapper.getModelMst(lang);
//		List<SkillMstDomain> skillMst = ExportMapper.getSkillMst(lang);
		
		items.add(new FileDataDomain(Filename_allData(), data.stream().map(t -> t.toCSV()).collect(Collectors.toList())));
		
		
//		items.add(new FileDataDomain(Filename_skills(), skillMst.stream().map(t -> t.toCSV()).collect(Collectors.toList())));
//		items.add(new FileDataDomain(Filename_models(), modelMst.stream().map(t -> t.toCSV()).collect(Collectors.toList())));
//		items.add(new FileDataDomain(Filename_departments(), busyoMst.stream().map(t -> t.toCSV()).collect(Collectors.toList())));
//		items.add(new FileDataDomain(Filename_employees(), syainMst.stream().map(t -> t.toCSV()).collect(Collectors.toList())));

		return items;
	}
	

    /**
     * 蟇ｾ雎｡繝輔ぃ繧､繝ｫ鄒､繧築ip蝨ｧ邵ｮ縺励◆縺�縺医〒繝ｬ繧ｹ繝昴Φ繧ｹ縺ｫ繧ｻ繝�繝医☆繧�
     * @param response
     * @param targetFiles
     * @throws Exception
     */
    private void createZIP(
        HttpServletResponse response,  
		String templateFolderPath,
        String lang,
		List<FileDataDomain> dataList
	) throws Exception {
        final byte[] newLine = "\n".getBytes();
        final byte[] bom = {(byte)0xef, (byte)0xbb, (byte)0xbf}; //繝輔ぃ繧､繝ｫ繧旦TF-8縺ｨ縺励※隗｣驥医＆縺帙ｋ縺溘ａ縺ｮBOM
//        final Charset fileChar = StandardCharsets.UTF_8;
		FolderFileUtil util = new FolderFileUtil();
		response.setContentType("application/ms-excel");
		String name = Filename_allData();
		
		response.setHeader("Content-Disposition", "attachment; filename*=UTF-8''"+(URLEncoder.encode(name, "UTF-8").replace("+", "%20"))); 
        try(
            OutputStream os = response.getOutputStream();
        		
//            ZipOutputStream zos = new ZipOutputStream(new BufferedOutputStream(os), fileChar)
        ){
            for(FileDataDomain data: dataList){
            	String colHeeaderStr = readAll(util.pathCombine(templateFolderPath, lang, data.fileName));
            	os.write(bom);
            	os.write(colHeeaderStr.getBytes(StandardCharsets.UTF_8));
                // Write the content
            	
	              for(String dataRow : data.dataRows){
	            	  os.write(newLine);
	            	  os.write(dataRow.getBytes(StandardCharsets.UTF_8));
		          }
	              os.flush();
//                ZipEntry ze = new ZipEntry(data.fileName);
//                zos.putNextEntry(ze);
//
//				/******* 繝�繝ｼ繧ｿ譖ｸ縺崎ｾｼ縺ｿ *******/
//                //BOM莉倅ｸ�
//                zos.write(bom);
//                //蛻励�倥ャ繝�菴懈��
//                String colHeeaderStr = readAll(util.pathCombine(templateFolderPath, lang, data.fileName));
//                zos.write(colHeeaderStr.getBytes(fileChar));
//                //繝�繝ｼ繧ｿ陦梧嶌霎ｼ縺ｿ
//                for(String dataRow : data.dataRows){
//                    zos.write(newLine);
//                    zos.write(dataRow.getBytes(fileChar));
//                }
//
//                zos.closeEntry();
            }
        }catch(Exception ex){
            throw ex;
        }
    }

    /**
     * 繝�繝ｳ繝励Ξ繝ｼ繝医ヵ繧｡繧､繝ｫ縺九ｉ蛻励�倥ャ繝�繝�繝ｼ繧ｿ隱ｭ蜃ｺ
     * @param templatePath
     * @return 蛻励�倥ャ繝�繝�繧ｭ繧ｹ繝�(繧ｫ繝ｳ繝槫玄蛻�繧�)
     * @throws IOException
     */
    private String readAll(final String templatePath) throws Exception {
        try(
            BufferedReader br = new BufferedReader(new InputStreamReader(new FileInputStream(new File(templatePath)), StandardCharsets.UTF_8));
        ){
            String str;
            StringBuffer sb = new StringBuffer();
            while ((str = br.readLine()) != null) {
                sb.append(str);
            }
            str = sb.toString();

            return str.startsWith("\uFEFF")
                ? str.substring(1)
                : str
            ;
        }catch(Exception e){
            throw e;
        }
    }
}
