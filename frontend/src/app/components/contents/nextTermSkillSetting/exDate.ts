import { Component, ViewChild } from "@angular/core";
import { ICellRendererParams, IAfterGuiAttachedParams } from "ag-grid";
import { ICellRendererAngularComp } from "ag-grid-angular";
import { CommonFunc } from "cmfcucai";

@Component({
    selector: 'exDate',
    template: `
        <div class="ctnCb"><input #containerInput class="inputs" name="a{{id}}" type="text" [(ngModel)]="value" maxlength="5"></div>
    `,
    styles: [
        `
            .ctnCb{
                width:100%;
                height:25px;
                line-height:25px;
                text-align:center;
                
            }
            .inputs{
                width: 100%;
                height: 100%;
                border: none;
                padding: 0 10px;
                line-height: 25px;
                outline: none;
                text-align:right;
            }
        `
    ],
  
  })
export class ExDate implements ICellRendererAngularComp{
    @ViewChild('containerInput') public containerInput;
    value;
    params;
    id = CommonFunc.smallUUID();
    disabled = true;
    refresh(params: any): boolean {
        return false;
    }
    agInit(params: ICellRendererParams): void {
        
        if(!params['isEdit'] || params.node.data.manual == '1' || params.node.data.manual == true){
            params.api.stopEditing();
            return;
        } 
        this.params = params;
        this.value = params.value;
        setTimeout(_=>{
            this.containerInput.nativeElement.focus();
        },200)
    }

    getValue() {
        return this.value;
    }

    afterGuiAttached?(params?: IAfterGuiAttachedParams): void {
        
    }

}