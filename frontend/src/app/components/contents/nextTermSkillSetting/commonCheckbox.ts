import { Component } from "@angular/core";
import { ICellRendererParams, IAfterGuiAttachedParams } from "ag-grid";
import { ICellRendererAngularComp } from "ag-grid-angular";

@Component({
    selector: 'commonCheck',
    template: `
        <div class="ctnCb"><input class="{{disabled ? 'disabled' : ''}}" type="checkbox" [(ngModel)]="value" (click)="onClick($event)" (change)="onChange($event)"></div>
    `,
    styles: [
        `
            input {
                cursor:pointer
            }
            .disabled{
                cursor:not-allowed;
            }
            .ctnCb{
                width:100%;
                height:25px;
                line-height:25px;
                text-align:center;
                
            }
        `
    ],
  
  })
export class CommonCheckbox implements ICellRendererAngularComp{
    value;
    params;
    disabled = true;
    refresh(params: any): boolean {
        
        return true;
    }
    agInit(params: ICellRendererParams): void {
        this.params = params;
        this.value = +params.value;
        this.disabled = params["disabled"];
        if(params.data.isEmpty && params["defaultCheck"] && params["disabled"] == false){
            params.data[params["field"]] = 1;
            params.data[params["facingKey"]] = 0;
            params.data.isEmpty = false;
            params.data.isEdit = 1;

            this.value = 1;
        }else{
            this.value = +params.value;
        }
    }
    onClick($event){
        if(this.disabled || this.value == 1 || this.value == true){
            $event.preventDefault()
        }

    }
    onChange($event){
        if(this.value == 1 || this.value == true){
            this.params.data[this.params["facingKey"]] = false;
            this.params.data[this.params["field"]] = true;
            this.params.data.isEdit = 1;
            this.params.api.redrawRows();
        }

    }
    afterGuiAttached?(params?: IAfterGuiAttachedParams): void {
        
    }

}