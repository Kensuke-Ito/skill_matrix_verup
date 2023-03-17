package jp.co.muratec.domain.skillEval.InternalUse;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class SkillEvalLeftWorks {
	int workCode;
	String workName;

    /** 次のレベルまでに必要なスキル数 */
	int leftCount;
}
