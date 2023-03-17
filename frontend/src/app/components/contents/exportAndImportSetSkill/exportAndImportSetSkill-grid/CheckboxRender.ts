import { Component } from "@angular/core";
import { ICellRendererParams, IAfterGuiAttachedParams } from "ag-grid";
import { ICellRendererAngularComp } from "ag-grid-angular";
//*ngIf="params.value != null && params.value != ''"
@Component({
    selector: 'checkBoxRender',
    template: `
        <div class="ctnCb">
        <input class=" custom {{field}}" type="checkbox" [(ngModel)]="value" (click)="onClick($event)" (change)="onChange($event)">
        {{params.value}}
        </div>

    `,
    styles: [
        `   .custom{
                margin: 0;
                margin-right: 5px
            }
            input {
                cursor:pointer
                
            }
            .ctnCb{
                overflow:hidden;
                display:flex;
                width:100%;
                height:25px;
                line-height:25px;
                text-align:left;
                
            }
        `
    ],
  
  })
export class CheckboxRender implements ICellRendererAngularComp{
    value;
    params;
    disabled = true;
    field;
    refresh(params: any): boolean {
        
        return true;
    }
    agInit(params: ICellRendererParams): void {
        this.params = params;
        this.value = params.data[params["field"]];
        this.field = params["field"];
    }
    onClick($event){
        let headerId = this.params["field"];
        let headerEl : any = document.querySelector('#'+headerId);
        if(headerEl){
            headerEl.checked = false;
        }
        //console.log(this.value)

    }
    onChange($event){
        this.params.data[this.params["field"]] = this.value;
        if(this.params['checkrow']){
            this.setSelect();
        }
        this.params.sub.next(this.field);
        this.params.data[this.params["fieldNmsya"]] = this.checkIsChecked();
        this.params.api.redrawRows();
    }
    afterGuiAttached?(params?: IAfterGuiAttachedParams): void {
        
    }

    
    setSelect(){
        for(let i = 0 ; i < this.params.colTakeEffect.length ; i++){
            this.params.data[this.params.colTakeEffect[i]] = this.value;
        }
        this.params.api.redrawRows();
	}

    checkIsChecked(){
        if(this.value == true) return true;
        for(let i = 0 ; i < this.params.colTakeEffect.length ; i++){
            if(this.params.data[this.params.colTakeEffect[i]] == true) return true;
        }
        return false;
    }
}