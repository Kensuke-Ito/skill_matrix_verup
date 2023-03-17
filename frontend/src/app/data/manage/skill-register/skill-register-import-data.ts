import { SkillRegisterExcelData } from "./skill-register-data-excel"
import { ManualExcelData } from "@app/data/manual-manage/manual-excel-data"
import { SkillTargetBusyoExcelData } from "../skill-target-busyo/skill-target-busyo-excel-data"


export class SkillImportData {
   skill: SkillRegisterExcelData
   manualLists: ManualExcelData[]
   busyoLists : SkillTargetBusyoExcelData[]

   constructor(skill, manualLists, busyoLists) {
       this.skill = skill,
       this.manualLists = manualLists,
       this.busyoLists = busyoLists
   }
}
