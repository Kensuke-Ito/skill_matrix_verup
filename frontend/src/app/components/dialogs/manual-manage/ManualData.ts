import { Injectable } from "@angular/core";
import { ManualRow } from "@app/data/manual-manage/manual-row";

@Injectable()
export class ManualData{
    public registerManual : ManualRow[] = [];
    public removeManual: ManualRow[] = [];
}