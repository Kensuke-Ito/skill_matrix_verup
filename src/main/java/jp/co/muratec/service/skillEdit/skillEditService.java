package jp.co.muratec.service.skillEdit;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import jp.co.muratec.domain.skillEdit.APIParam.*;
import jp.co.muratec.domain.skillEdit.APIResult.*;
import jp.co.muratec.domain.skillEval.InternalUse.SkillEvalResultDomain;
import jp.co.muratec.mapper.options.EditOptionsMapper;
import jp.co.muratec.mapper.skillEdit.*;
import jp.co.muratec.service.ServiceBase;
import jp.co.muratec.service.common.UserService;
import jp.co.muratec.service.skillEval.SkillEvalService;
import jp.co.muratec.exception.SkillEditDataNotFoundException;
import jp.co.muratec.Util.domain.programIdEnum;

import java.util.List;
import java.util.stream.Collectors;
import java.util.Collections;

@Service
@Transactional(readOnly = true)
public class skillEditService extends ServiceBase {
	
	@Autowired
	private EditOptionsMapper EditOptionsMapper;
	@Autowired
	private UserInfoMapper UserInfoMapper;
	@Autowired
	private SkillEditDataMapper SkillEditDataMapper;
	
	@Autowired
	private SkillEvalService skillEvalService;
	
	@Autowired
	private UserService userService;
	
	
	private String getProgramId_user(){
        return programIdEnum.CSG_USR.name();
	}
	private String getProgramId_eval(){
        return programIdEnum.CSG_EVAL.name();
	}
	
	/**
	 * 初期表示データ取得
	 * @param targetUserId 対象社員番号
	 * @param targetUserKind 社員種別(1:社員 2:協力会社社員)
	 * @param lang
	 * @return
	 * @throws Exception
	 */
	public SkillEditInitialDomain getInitialData(String targetUserId,int targetUserKind, String lang) throws Exception{

		//プルダウンメニューデータ取得
		SkillEditInitialDomain initialData = new SkillEditInitialDomain();
		initialData.yearList = EditOptionsMapper.getYear(targetUserId);
		if(initialData.yearList == null || initialData.yearList.size() == 0){
			//個人スキル入力データの対象でない場合
			throw new SkillEditDataNotFoundException();
		}
		initialData.evalList = EditOptionsMapper.getEval(targetUserId, lang);

		//表示対象ユーザの情報を取得
		int lastYear = Collections.max(initialData.yearList);
		List<UserInfoDomain> _userInfo;
		switch(targetUserKind) {
			case 1 :
				_userInfo = UserInfoMapper.getSyainInfo(targetUserId, lastYear, lang);
				break;
			case 2 :
				_userInfo = UserInfoMapper.getPartnerInfo(targetUserId, lastYear, lang);
				break;
			default :
				throw new IllegalArgumentException();
		}
		
		initialData.userInfo = (_userInfo == null || _userInfo.size() == 0)
										? null
										: _userInfo.get(0)
										; 

		initialData.modelList = SkillEditDataMapper.getModels(targetUserId, lastYear, lang);

		return initialData;
	}

	/**
	 * LC～機種のツリーデータ取得
	 * @param targetUserId 対象社員番号
	 * @param year 参照年度
	 * @param lang
	 * @return
	 * @throws Exception
	 */
	public List<ModelsDomain> getModelList(String targetUserId,int year, String lang) throws Exception{
		return SkillEditDataMapper.getModels(targetUserId, year, lang);
	}

	//グリッドデータ取得
	public SkillEditModifyDomain getData(String targetUserId, int year, int LCCD, int CLSCD, int MDLCD, String lang) throws Exception{
		SkillEditModifyDomain data = new SkillEditModifyDomain();
		data.status = SkillEditDataMapper.getStatus(targetUserId, year, LCCD, CLSCD, MDLCD, lang).get(0);
		data.skillEditData = SkillEditDataMapper.getSkillEditData(targetUserId, year, LCCD, CLSCD, MDLCD, lang);
		
		//レベル情報を別途取得して親データと結合
		List<SkillEvalResultDomain> SkillEvalResult = skillEvalService.getSkillEvalTable(targetUserId, year, lang);
		List<SkillEvalResultDomain> MatchedSkillEvalList = 
										SkillEvalResult.stream()
										.filter(
											el ->
												el.getYear() == year &&
												el.getSyain().equals(targetUserId) &&
												el.getModelCode() == MDLCD
										).collect(Collectors.toList());
		if(MatchedSkillEvalList.size() > 0) {
			SkillEvalResultDomain MatchedSkillEval = MatchedSkillEvalList.get(0);

			data.levelInfo.setBeginLv(MatchedSkillEval.getBeginLv());
			data.levelInfo.setNowLv(MatchedSkillEval.getNowLv());
			if(MatchedSkillEval.getNowSkillEvalLeftWorksList().size() == 1) {
				data.levelInfo.setRequireWrk(MatchedSkillEval.getNowSkillEvalLeftWorksList().get(0).getWorkName());
				data.levelInfo.setRequireCnt(MatchedSkillEval.getNowSkillEvalLeftWorksList().get(0).getLeftCount());
			}
		}
		return data;
	}


	//保存処理
	public void setData(EditedDataDomain param) throws Exception {
        //ログインユーザID
        String userid = userService.getUserId();
		
		if(param.isByEvaluator()) {
			//評価者用
			
			//共通処理
			if(param.getSkillDataList() != null && param.getSkillDataList().size() > 0) {
				//グリッドデータ登録処理（[ファンクション：評価ステータス詳細更新]）
				SkillEditDataMapper.updateEvalEditData(
					param.getSkillDataList(), 
					param.getTargetUserId(),
					param.getYear(),
					param.getReqType(),
					userid,
					getProgramId_eval() 
				);
			}
			
			switch (param.getReqType()){
				case asSave :
					//共通処理のみ実行
					break;
				case asApply :
					throw new UnsupportedOperationException("illegal action.");
				case asApprove :
					SkillEditDataMapper.updateForApprove(
						userid,
						getProgramId_eval(),
						param.getTargetUserId(),
						param.getYear(),
						param.getLCCD(),
						param.getCLSCD(),
						param.getMDLCD()
					);
					break;
				case asRetract :
					SkillEditDataMapper.updateForRetruct(
						userid,
						getProgramId_eval(),
						param.getTargetUserId(),
						param.getYear(),
						param.getLCCD(),
						param.getCLSCD(),
						param.getMDLCD()
					);
					
					SkillEditDataMapper.mailSendAboutRetract(
						param.getTargetUserId(),  
						userid.substring(1), //先頭の「C」
						param.getYear(), 
						param.getLCCD(),
						param.getCLSCD(),
						param.getMDLCD(),
						param.getLang(), 
						userid, 
						getProgramId_eval()
					);
					break;
				case asEvaluatorChange :
					SkillEditDataMapper.updateForEvaluatorChange(
						param.getNewEvaluator(),
						userid,
						getProgramId_eval(),
						param.getTargetUserId(),
						param.getYear(),
						param.getLCCD(),
						param.getCLSCD(),
						param.getMDLCD()
					);
					
					SkillEditDataMapper.mailSendAboutEvaluate(
						param.getTargetUserId(), 
						param.getNewEvaluator(),
						param.getYear(), 
						param.getLCCD(),
						param.getCLSCD(),
						param.getMDLCD(),
						param.getLang(), 
						userid, 
						getProgramId_eval()
					);
					break;
				default :
					throw new UnsupportedOperationException("unknown action.");
			}
			
		}else {
			//被評価者用

			//共通処理
			if(param.getSkillDataList() != null && param.getSkillDataList().size() > 0) {
				//グリッドデータ登録処理（[ファンクション：評価ステータス詳細更新]）
				SkillEditDataMapper.updateMyselfEditData(
					param.getSkillDataList(), 
					param.getTargetUserId(),
					param.getYear(),
					userid,
					getProgramId_user()
				);
			}
						
			switch (param.getReqType()){
				case asSave :
					//共通処理のみ実行
					break;
				case asApply :
					SkillEditDataMapper.updateForRequest(
						param.getNewEvaluator(), 
						userid, 
						getProgramId_user(), 
						param.getTargetUserId(), 
						param.getYear(),
						param.getLCCD(),
						param.getCLSCD(),
						param.getMDLCD()
					);

                    System.out.println("----------------------------------------------------------------");
                    System.out.println(param.getNewEvaluator());
                    System.out.println(param.getTargetUserId());
                    System.out.println("----------------------------------------------------------------");
					SkillEditDataMapper.mailSendAboutEvaluate(
						param.getTargetUserId(), 
						param.getNewEvaluator(), 
						param.getYear(), 
						param.getLCCD(),
						param.getCLSCD(),
						param.getMDLCD(),
						param.getLang(), 
						userid, 
						getProgramId_user()
					);
					break;
				case asApprove :
					throw new UnsupportedOperationException("illegal action.");
				case asRetract :
					throw new UnsupportedOperationException("illegal action.");
				case asEvaluatorChange :
					throw new UnsupportedOperationException("illegal action.");
				default :
					throw new UnsupportedOperationException("unknown exec.");
			}
		}
	}	
}