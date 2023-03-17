import { Injectable } from "@angular/core";
import { HttpClient } from '@angular/common/http';
import { Globals } from "@app/globals";
import { throws } from "assert";
import { environment } from "environments/environment";

@Injectable( )
export  class  ConfigService  {
    constructor (
        public globals: Globals,
        private http: HttpClient
     )  {}
     
    async getVersion(): Promise<any>{
        return await this.http.get('./assets/excelmasterversion.json')
            .toPromise().then(res => {return res}).catch(err => throws(()=>"error"));
    }

    async readVersion(){
        try{
            let version = await this.getVersion();
                this.globals.versionMaster01 = version.VERSION_MASTER_01;
                this.globals.versionMaster02 = version.VERSION_MASTER_02;
                this.globals.versionMaster03 = version.VERSION_MASTER_03;
                this.globals.versionMaster04 = version.VERSION_MASTER_04;
                this.globals.versionMaster05 = version.VERSION_MASTER_05;
                this.globals.versionMaster06 = version.VERSION_MASTER_06;
                this.globals.versionMaster07 = version.VERSION_MASTER_07;
           
        }catch(error){
            throw("fileError");
        }
    }

}