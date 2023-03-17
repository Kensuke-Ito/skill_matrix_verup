package jp.co.muratec.service.skillEval;

import java.util.ArrayList;
import java.util.Arrays;
//import java.util.HashMap;
import java.util.List;
import java.util.OptionalInt;
import java.util.stream.Collectors;
//import java.util.stream.Stream;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

//import jp.co.muratec.Util.domain.Stream.extArrayList;
//import jp.co.muratec.Util.domain.Stream.extStream;
import jp.co.muratec.domain.skillEval.DBRecord.CsgvLvDomain;
import jp.co.muratec.domain.skillEval.DBRecord.CsgvScoreDomain;
import jp.co.muratec.domain.skillEval.InternalUse.SkillEvalLeftWorks;
import jp.co.muratec.domain.skillEval.InternalUse.SkillEvalResultDomain;
import jp.co.muratec.mapper.skillEval.SkillEvalMapper;


/**
 * スキルレベル計算用クラス？
 * 詳細は大野に
 * (クエリ発効時点でレベル計算をoracle側で行う形に修正したい)
 */
@Service
@Transactional(readOnly = true)
public class SkillEvalService {

	@Autowired
	private SkillEvalMapper skillEvalMapper;
	
	public List<SkillEvalResultDomain> getSkillEvalTable(
		String Syain,
		Integer year,
		String lang
	){
		return getSkillEvalTable(
			Arrays.asList(new String[] {Syain}),
			new Integer(year),
			lang
		);
	}
	
	public List<SkillEvalResultDomain> getSkillEvalTable(
		List<String> Syain,
		Integer year,
		String lang
	){
		List<CsgvScoreDomain> Scores = skillEvalMapper.GetCsgvScore(Syain, year);
		List<CsgvLvDomain> Levels = skillEvalMapper.GetCsgvLv(lang);	
		
		List<SkillEvalResultDomain> results = 
            Scores.stream().map(el -> {
                return new SkillEvalResultDomain(
                    el.getSyain(),
                    el.getYear(),
                    el.getMdlCd()
                );
            })
            .distinct()
            .collect(Collectors.toList());
		
		for(SkillEvalResultDomain result : results) {

            //謎アイテム
			List<CsgvScoreDomain> AppendScores = Scores.stream()
				.filter(
					el ->
						el.getSyain().equals(result.getSyain()) &&
						el.getYear() == result.getYear() && 
						el.getMdlCd() == result.getModelCode()
				)
				.collect(Collectors.toList());
						
			//期初のレベルを算出(各作業のレベルのうち最小値＝機種単位のレベル)
			OptionalInt _beginLv = 
				AppendScores.stream()
                    .map( el -> calcLV(Levels, el.getMdlCd(), el.getWrkCd(), el.getBeginScore()) )
                    .filter(el -> el.isPresent())
                    .mapToInt(el -> el.getAsInt())
                    .min()
                ;
            result.setBeginLv(
                _beginLv.isPresent() 
                    ? _beginLv.getAsInt() 
                    : 0
            );
			 
			//現在のレベルを算出(各作業のレベルのうち最小値＝機種単位のレベル)
			OptionalInt _nowLv = 
				AppendScores.stream()
                    .map( el -> calcLV(Levels, el.getMdlCd(), el.getWrkCd(), el.getNowScore()) )
                    .filter(el -> el.isPresent())
                    .mapToInt(el -> el.getAsInt())
                    .min()
                ;
            result.setNowLv(
                _nowLv.isPresent() 
                    ? _nowLv.getAsInt() 
                    : 0
            );
			
			//機種・作業に対応するレベルマスタデータが存在すれば、
			//各作業について、次のレベルまでの不足スキル数を取得
			if(_nowLv.isPresent()) {
                List<SkillEvalLeftWorks> _nowSkillEvalLeftWorksList = new ArrayList<>();
				Levels.stream()
				.filter(el ->
						el.getMdlCd() == result.getModelCode() &&
						el.getLv() == result.getNowLv() + 1
				).forEach(el -> {
                    //↓データが常に一件の想定？
                    CsgvScoreDomain TmpScore = AppendScores.stream().filter(elm -> elm.getWrkCd() == el.getWrkCd()).findFirst().orElse(null);
                    if(TmpScore != null && (el.getReqNum() > TmpScore.getNowScore())) {
                        _nowSkillEvalLeftWorksList.add(
                            new SkillEvalLeftWorks(
                                el.getWrkCd(), 
                                Levels.stream().filter(elm -> elm.getWrkCd() == el.getWrkCd()).findFirst().get().getWrkName(),
                                el.getReqNum() - TmpScore.getNowScore()
                            )
                        );
                    }
                });
				result.setNowSkillEvalLeftWorksList(_nowSkillEvalLeftWorksList);
			}
		}
		
		return results;
	}

    /**
     * 機種・作業コードが同一のレベルマスタデータから、scoreに対応する「作業単位で見た」レベルを決定する
     * (そのscoreで得られる最大レベル＝対応レベル)
     * (「最終的に必要な機種単位のレベル」決定の前処理を実行する)
     * @return 対応レベル, filter条件に対応するデータが存在しない場合はOptionalInt.empty()
     */
    private OptionalInt calcLV(List<CsgvLvDomain> Levels, int mdlcd, int wrkcd, int score){
        OptionalInt lv = 
            Levels.stream()
                .filter(el ->
                    el.getMdlCd() == mdlcd &&
                    el.getWrkCd() == wrkcd &&
                    el.getReqNum() <= score
                ).mapToInt(el -> el.getLv())
                .max();

        return lv;
    }
}
