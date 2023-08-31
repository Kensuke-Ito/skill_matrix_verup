import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable()
export class Globals {
    parentMasterId: number = 0;
    viewResult = false;
    isDisabledSearch = true;
    requiredExport: boolean;
    requiredImport: boolean;
    subjectReload: Subject<any> = new Subject<any>();
    tabId = "";
    versionMaster01: string;
    versionMaster02: string;
    versionMaster03: string;
    versionMaster04: string;
    versionMaster05: string;
    versionMaster06: string;
    versionMaster07: string;
    usrId: string;

}
