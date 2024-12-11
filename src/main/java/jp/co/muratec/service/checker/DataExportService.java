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
    
	// loggerè³å¤‚ï½¾?½©
    Logger logger = LoggerFactory.getLogger(getClass().getName());

    @Value("${DataExport.FolderPath}")
    String _FolderPath;
    /** èœ??½ºèœ‰å¸™ãƒ¦ç¹ï½³ç¹åŠ±Îç¹ï½¼ç¹åŒ»ãƒµç¹§?½©ç¹ï½«ç¹ï¿½ç¹ä»£ã?(èŸå¤œÎšéšª?½­è³å£¼?¿½?½¤) */
    String FolderPath(){ return DecodeTextUtil.decodeProperties(_FolderPath);}
    //String FolderPath(){ return _FolderPath;}

    @Value("${DataExport.Filename_zip}")
    String _Filename_zip;
    /** èœ??½ºèœ‰å­µipç¹è¼”ãƒç¹§?½¤ç¹ï½«èœ·å’²?½§?½°(èŸå¤œÎšéšª?½­è³å£¼?¿½?½¤) */
    String Filename_zip(){ return DecodeTextUtil.decodeProperties(_Filename_zip);}
    //String Filename_zip(){ return _Filename_zip;}

    @Value("${DataExport.Filename_allData}")
    String _Filename_allData;
    /** èœ??½ºèœ‰å¸™ãƒ¦ç¹ï½³ç¹åŠ±Îç¹ï½¼ç¹åŒ»ãƒµç¹§?½¡ç¹§?½¤ç¹ï½«èœ·å’²?½§?½°(èœˆï½¨ç¹ï¿½ç¹ï½¼ç¹§?½¿èœ??½ºèœ‰ï¿½)(èŸå¤œÎšéšª?½­è³å£¼?¿½?½¤) */
    String Filename_allData(){ return DecodeTextUtil.decodeProperties(_Filename_allData);}
    //String Filename_allData(){ return _Filename_allData;}

    @Value("${DataExport.Filename_employees}")
    String _Filename_employees;
    /** èœ??½ºèœ‰å¸™ãƒ¦ç¹ï½³ç¹åŠ±Îç¹ï½¼ç¹åŒ»ãƒµç¹§?½¡ç¹§?½¤ç¹ï½«èœ·å’²?½§?½°(é‰ï½¾èœ©?½¡ç¹æ§­ã›ç¹§?½¿)(èŸå¤œÎšéšª?½­è³å£¼?¿½?½¤) */
    String Filename_employees(){ return DecodeTextUtil.decodeProperties(_Filename_employees);}
    //String Filename_employees(){ return _Filename_employees;}

    @Value("${DataExport.Filename_departments}")
    String _Filename_departments;
    /** èœ??½ºèœ‰å¸™ãƒ¦ç¹ï½³ç¹åŠ±Îç¹ï½¼ç¹åŒ»ãƒµç¹§?½¡ç¹§?½¤ç¹ï½«èœ·å’²?½§?½°(è«¡?¿½è½¤?½¹ç¹æ§­ã›ç¹§?½¿)(èŸå¤œÎšéšª?½­è³å£¼?¿½?½¤) */
    String Filename_departments(){ return DecodeTextUtil.decodeProperties(_Filename_departments);}
    //String Filename_departments(){ return _Filename_departments;}

    @Value("${DataExport.Filename_models}")
    String _Filename_models;
    /** èœ??½ºèœ‰å¸™ãƒ¦ç¹ï½³ç¹åŠ±Îç¹ï½¼ç¹åŒ»ãƒµç¹§?½¡ç¹§?½¤ç¹ï½«èœ·å’²?½§?½°(è®–æº½?½¨?½®ç¹æ§­ã›ç¹§?½¿)(èŸå¤œÎšéšª?½­è³å£¼?¿½?½¤) */
    String Filename_models(){ return DecodeTextUtil.decodeProperties(_Filename_models);}
    //String Filename_models(){ return _Filename_models;}

    @Value("${DataExport.Filename_skills}")
    String _Filename_skills;
    /** èœ??½ºèœ‰å¸™ãƒ¦ç¹ï½³ç¹åŠ±Îç¹ï½¼ç¹åŒ»ãƒµç¹§?½¡ç¹§?½¤ç¹ï½«èœ·å’²?½§?½°(ç¹§?½¹ç¹§?½­ç¹ï½«é¬??¿½é€¶?½®ç¹æ§­ã›ç¹§?½¿)(èŸå¤œÎšéšª?½­è³å£¼?¿½?½¤) */
    String Filename_skills(){ return DecodeTextUtil.decodeProperties(_Filename_skills);}
    //String Filename_skills(){ return _Filename_skills;}

/*////////////////////////////////////////////////////////////////////////////////////
// ?¿½?½¼æ»‚ï½¼æ»‚ï½¼?¿½
////////////////////////////////////////////////////////////////////////////////////*/

	/**
	 * é€•ï½»é«±?½¢è­šï½¡è‰ï½¶ç¸º?½«èŸ??½¾è ¢æ‡Šâ??ç¹§ä¹ãƒ§ç¹ï½¼ç¹§?½¿èœ¿é–€?½¾?¿½?
     * ç¹ï½¬ç¹å¶Îéšªè‚²?½®åŠ±?½‚ç¸ºè–™ï¿½?½®è³?½­ç¸º?½§é™¦å¾Œâ–²ç¸º?½¦ç¸º?¿½ç¹§åŒº?½¨?½¡è®’ï¿½
     * ç¹æ‚¶Î›ç¹ï¿½ç¹§?½¯ç¹æ‡Šãƒ£ç¹§?½¯ç¹§?½¹éš•âˆ«?½´?¿½
	 * @param param é€•ï½»é«±?½¢è­šï½¡è‰ï½¶ç¹ä»£Î›ç¹ï½¡ç¹ï½¼ç¹§?½¿
	 * @returnç¸²?¿½ç¹ï½¬ç¹å¶Îéšªè‚²?½®æ€œï½¾å¾Œï¿½?½®ç¹ï¿½ç¹ï½¼ç¹§?½¿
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
		//ç¹å¶?¿½?½¼ç¹§?½¹ç¸º?½«ç¸ºå¶?½‹ç¹ï¿½ç¹ï½¼ç¹§?½¿ç¸º?½®èœ¿é–€?½¾?¿½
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
		//ç¹ï½¬ç¹å¶Îç¹æ§­ã›ç¹§?½¿èœ¿é–€?½¾?¿½
		List<LvMstDomain> lvMst = ExportMapper.getLvMst();
		//ç¹ï½¬ç¹å¶Îéšªè‚²?½®åŠ±â†“è?¢?¿½éš•â?šâ?‘è›Ÿ?½¤(ç¹ï½¦ç¹ï½¼ç¹§?½¶+è®–æº½?½¨?½®+è´æ‡ˆï½¥?½­+é©•ç–²?¿½å…ˆç??)ç¸º?½®ç¸º?½¿ç¹§è²å™ç¹§é›??¿½?½ºç¸º?¿½
		List<AchievedCountDomain> _achievedCount = 
			data.stream()
			.collect(Collectors.groupingBy(record -> 
				new AchievedCountDomain(record.USRID, record.MDLCD, record.WRKCD)
			)).entrySet().stream()
			.map(x -> 
				new AchievedCountDomain(x.getKey().USRID, x.getKey().MDLCD, x.getKey().WRKCD, x.getValue().stream().mapToInt(r -> r.HASSKL).sum())
			).collect(Collectors.toList())
		;

		//ç¹ï½¦ç¹ï½¼ç¹§?½¶+è®–æº½?½¨?½®(è •å¾Œã€’éšªè‚²?½®æ€œï½¾å¾Œï¿½?½®ç¹ï½¬ç¹å¶Îç¹§è²ï¿½?½¥ç¹§å¾Œï½?)
		List<AchievedCountDomain> user_Model_Lv = 
			_achievedCount.stream().collect(Collectors.groupingBy(record -> 
				new AchievedCountDomain(record.USRID, record.MDLCD)
			)).entrySet().stream()
			.map(x -> 
				new AchievedCountDomain(x.getKey().USRID, x.getKey().MDLCD)
			).collect(Collectors.toList())
		;

		//ç¹ï½¦ç¹ï½¼ç¹§?½¶+è®–æº½?½¨?½®ç¸º?½®ç¹ï½¬ç¹å¶Îéšªè‚²?½®?¿½
		for (AchievedCountDomain r_user_Model_Lv : user_Model_Lv) {
			//ç¸²å¾ŒÎ˜ç¹ï½¼ç¹§?½¶+è®–æº½?½¨?½®ç¸²é˜ªâ†“èŸ‡?½¾è ¢æ‡Šâ??ç¹§ä¹ï¿½å¾ŒÎ˜ç¹ï½¼ç¹§?½¶+è®–æº½?½¨?½®+è´æ‡ˆï½¥?½­+é©•ç–²?¿½å…ˆç?šç¸²é˜ª?¿½?½®è¬šï½½èœ??½º
			List<AchievedCountDomain> user_model_work_count = 
				_achievedCount.stream().filter( r ->
					r.USRID.equals(r_user_Model_Lv.USRID) && r.MDLCD.equals(r_user_Model_Lv.MDLCD) && r.WRKCD != null
				).collect(Collectors.toList())
			;
			//èŸ??½¾è ¢æ‡Šâ??ç¹§ä¹Îç¹å¶Îéšªè‚²?½®åŠ±?¿½æ§­ã›ç¹§?½¿ç¸º?½®è¬šï½½èœ??½º
			List<LvMstDomain> _lvMst =
				lvMst.stream()
				.filter( r ->
					user_model_work_count.stream().anyMatch(r2 -> 
						/*r2.WRKCD.equals(r.WRKCD) &&*/ r2.MDLCD.equals(r.MDLCD) 
					)
				).collect(Collectors.toList());

			//è­šï½¡è‰ï½¶ç¹§å‘ˆï½º?¿½ç¸ºæº˜â??ç¹ï½¬ç¹å¶Îç¹§è²å™è •ï¿½
			if(_lvMst.size() > 0){
				List<Pair<String, Integer>> model_lv = 
					_lvMst.stream().filter(r ->
						user_model_work_count.stream()				
						.anyMatch( r2 -> 
							r2.MDLCD.equals(r.MDLCD) && 
							r2.WRKCD.equals(r.WRKCD) && 							
							r.REQNUM <= r2.count
						)
					//è´æ‡ˆï½¥?½­è›»?½¥ç¸º?½®è­›ï¿½èŸï½§ç¹ï½¬ç¹å¶Îéšªè‚²?½®?¿½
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
					//è®–æº½?½¨?½®è›»?½¥ç¸º?½®è­›ï¿½è´å¼±Îç¹å¶Îéšªè‚²?½®æš¦?½¼?¿½ ?¿½?½¼?¿½ è­›ï¿½é‚¨ã‚‰å™ªç¸º?½«è ¢?¿½éš•â?šâ?‘ç¹ï½¬ç¹å¶Îè›Ÿ?½¤?¿½?½¼?¿½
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

		//ç¹ï½¬ç¹å¶Îç¹§è²ï¿½?¿½ç¹ï¿½ç¹ï½¼ç¹§?½¿ç¸º?½«éš§?½°ç¹§âˆšâ?‘ç¸ºç¿«?¼?+ç¹ï½¬ç¹å¶Îè­šï½¡è‰ï½¶é©•ï½©é€•ï½¨
		data = data.stream().map(r -> {
			r.level = user_Model_Lv.stream().filter(r2 ->
				r.USRID.equals(r2.USRID) &&
				r.MDLCD.equals(r2.MDLCD)
			).mapToInt(r2 -> r2.level).min().orElse(0); //1è‰ï½¶ç¸ºåŠ±Â°ç¸º?½ªç¸º?¿½ç¸º?½¯ç¸ºå£¹â–¡ç¸ºå¾Œï¿½âˆ½?½½è¼”Â°ç¸º?½®é«¢é¦´?¼?ç¸º?¿½ç¸º?½§éšï¿½è¬¨?½°è‰ï½¶ç¸º?½¾ç¸ºæº˜ï¿½?½¯0è‰ï½¶ç¸º?½®è­ã‚…?¿½?½®èœ??½¦é„‚ï½®ç¹§å®šï½¡å¾Œâ‰§
			return r;
		}).filter(r -> 
			( (lv == null) || (StringUtils.isEmpty(lv)) )
				? true
				: Integer.parseInt(lv) == r.level
		).collect(Collectors.toList());

		return data;
	}


/*////////////////////////////////////////////////////////////////////////////////////
//ç¹§?½¨ç¹§?½¯ç¹§?½¹ç¹æ˜´?¿½?½¼ç¹äº¥?¿½?½¦é€??¿½
////////////////////////////////////////////////////////////////////////////////////*/
    /** èœˆï½¨ç¹ï¿½ç¹ï½¼ç¹§?½¿èœ??½ºèœ‰å¸™ã€’ç¹§?½¨ç¹§?½¯ç¹§?½¹ç¹æ˜´?¿½?½¼ç¹åŒ»?¼?ç¹§å¾Œï½‹zipç¹è¼”ãƒç¹§?½¤ç¹ï½«ç¸º?½®èœ¿é–€?½¾?¿½ */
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
	 * zipç¸º?½«è­¬?½¼é‚é˜ªâ˜?ç¹§ä¹ãƒµç¹§?½¡ç¹§?½¤ç¹ï½«ç¸º?½®èœ·å’²?½§?½°èœ¿ç¿«?¿½?½³ç¹ï¿½ç¹ï½¼ç¹§?½¿ç¸º?½®è¬–ï¿½è³?¿½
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
		//é€•ï½»é«±?½¢è­šï½¡è‰ï½¶ç¸º?½«èŸ??½¾è ¢æ‡Šâ??ç¹§ä¹ãƒ§ç¹ï½¼ç¹§?½¿èœ¿é–€?½¾?¿½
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
		//ç¹æ§­ã›ç¹§?½¿é‚‰ï½»ç¹ï¿½ç¹ï½¼ç¹§?½¿ç¸º?½®èœ¿é–€?½¾?¿½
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
     * èŸ??½¾é›ï½¡ç¹è¼”ãƒç¹§?½¤ç¹ï½«é„’ï½¤ç¹§ç¯‰ipè¨?½§é‚µ?½®ç¸ºåŠ±â—?ç¸º?¿½ç¸ºåŒ»ã€’ç¹ï½¬ç¹§?½¹ç¹æ˜´Î¦ç¹§?½¹ç¸º?½«ç¹§?½»ç¹ï¿½ç¹åŒ»â˜?ç¹§?¿½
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
        final byte[] bom = {(byte)0xef, (byte)0xbb, (byte)0xbf}; //ç¹è¼”ãƒç¹§?½¤ç¹ï½«ç¹§æ—¦TF-8ç¸º?½¨ç¸ºåŠ±â€»éš—ï½£é©¥åŒ»?¼?ç¸ºå¸™ï½‹ç¸ºæº˜ï½ç¸º?½®BOM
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
//				/******* ç¹ï¿½ç¹ï½¼ç¹§?½¿è­–ï½¸ç¸ºå´ï½¾?½¼ç¸º?½¿ *******/
//                //BOMè‰å€??½¸?¿½
//                zos.write(bom);
//                //è›»åŠ±?¿½å€¥ãƒ£ç¹ï¿½è´æ‡ˆï¿½?¿½
//                String colHeeaderStr = readAll(util.pathCombine(templateFolderPath, lang, data.fileName));
//                zos.write(colHeeaderStr.getBytes(fileChar));
//                //ç¹ï¿½ç¹ï½¼ç¹§?½¿é™¦æ¢§å¶Œéœ?½¼ç¸º?½¿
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
     * ç¹ï¿½ç¹ï½³ç¹åŠ±Îç¹ï½¼ç¹åŒ»ãƒµç¹§?½¡ç¹§?½¤ç¹ï½«ç¸ºä¹ï½‰è›»åŠ±?¿½å€¥ãƒ£ç¹ï¿½ç¹ï¿½ç¹ï½¼ç¹§?½¿éš±?½­èœ??½º
     * @param templatePath
     * @return è›»åŠ±?¿½å€¥ãƒ£ç¹ï¿½ç¹ï¿½ç¹§?½­ç¹§?½¹ç¹ï¿½(ç¹§?½«ç¹ï½³ç¹æ§«ç?è›»?¿½ç¹§?¿½)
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
