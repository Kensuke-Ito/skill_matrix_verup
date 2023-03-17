package jp.co.muratec.domain.exportAndImportSetSkill;

import java.util.List;

import lombok.Data;

@Data
public class exportAndImportSetSkillDataSearch {
	List<EmplInfoResponse> emplInfos;
	List<ModelReponse> mdls;
	MaxTermResponse mterm;
}
