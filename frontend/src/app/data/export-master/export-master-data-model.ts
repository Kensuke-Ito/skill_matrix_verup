import { SkillRegisterGridData } from "../manage/skill-register/skill-register-grid-data.model";
import { MstPartnerGridData } from "../manage/mst-partner/mst-partner-grid-data.model";
import { MstLocationGridData } from "../manage/mst-loc/mst-loc-grid-data.model";
import { MstEvalGridData } from "../manage/mst-eval/mst-eval-grid-data.model";
import { MstEmpGridData } from "../manage/mst-emp/mst-emp-grid-data.model";
import { MstColumnGridData } from "../manage/mst-column/mst-column-grid-data.model";
import { LvManageGridData } from "../manage/lv-manage/lv-manage-grid-data.model";

export class ExportDataMaster {
    skillRegisterGridData: SkillRegisterGridData[] = [];
    mstPartnerGridData: MstPartnerGridData[];
    mstLocationGridData: MstLocationGridData[];
    mstEvalGridData: MstEvalGridData[];
    mstEmpGridData: MstEmpGridData[];
    mstColumnGridData: MstColumnGridData[];
    lvManageGridData: LvManageGridData[];
}