package jp.co.muratec.mapper.dialogs;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import jp.co.muratec.domain.dialogs.skillTargetBusyo.SkillTargetBusyoDomain;

@Mapper
public interface SkillTargetBusyoMapper {

	public List<SkillTargetBusyoDomain> getList(
		@Param("skillCode") int skillCode,
		@Param("lang") String lang,
		@Param("departmentCode") Integer departmentCode,
		@Param("officeId") Integer officeId,
		@Param("busyoId") Integer busyoId,
		@Param("selectedType") int selectedType //"選択済のみ：1 未選択のみ：0 全て：-1"
	);

	public void register(
		@Param("skillCode") int skillCode,
        @Param("registerBusyoCodes") List<Integer> registerBusyoCodes,
        @Param("userId") String userId,
		@Param("programId") String programId
	);

	public void remove(
		@Param("skillCode") int skillCode,
        @Param("removeBusyoCodes") List<Integer> removeBusyoCodes
	);
	
}
