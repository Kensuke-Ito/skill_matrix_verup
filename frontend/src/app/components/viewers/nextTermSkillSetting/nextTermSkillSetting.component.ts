
import {take} from 'rxjs/operators';
import {
	Component,
	OnInit,
	AfterViewInit,
	ViewChild,
	ElementRef,
} from "@angular/core";
import { CommonCheckbox } from "@app/components/contents/nextTermSkillSetting/commonCheckbox";
import { ExDate } from "@app/components/contents/nextTermSkillSetting/exDate";
import { MstChild } from "@app/data/check-target/mst-child";
import { Mst } from "@app/data/mst";
import { checkSkillLvService } from "@app/services/check-skillLv.service";
import { ErrorService } from "@app/services/error.service";
import { LoadingManageService } from "@app/services/loading-manage.service";
import { SkillSettingService } from "@app/services/skillSetting/skillSetting.service";
import { UserService } from "@app/services/user.service";
import { LoadingService, MessageService } from "@cfw/service";
import { CollaboGridComponent } from "@cfw/ui";
import { TranslateService } from "@ngx-translate/core";
import {CommonDate} from "cmfcucai";
@Component({
	selector: "nextTermSkillSetting",
	templateUrl: "./nextTermSkillSetting.component.html",
	styleUrls: ["./nextTermSkillSetting.component.css"],
})
export class NextTermSkillSettingComponent{
	@ViewChild("mainGrid") mainGrid: CollaboGridComponent;
	frameWidth = [25,75];
	columnDefs;
	_officeMst: MstChild[] = [];
	_busyoMst: MstChild[] = [];
	options : any = {
		officeList : [],
		departmentList : [],
		busyoList : []
	};
	optionsTemp : any = {
		officeList : [],
		departmentList : [],
		busyoList : []
	};
	searchCondition = {
		departmentId : "",
		officeId : "",
		busyoId : ""
	};
	busyos = {};
	dataGrid = [];
	isDisabled = true;
	isEdit = false;
	frameworkComponents = {
        commonCheckbox: CommonCheckbox,
		exDate : ExDate
    };
	show = false;
	is1112 = false;
	constructor(
		private translateService : TranslateService,
		private service : SkillSettingService,
		private messageService: MessageService,
		private loadingService:LoadingService,
		private loadingSv: LoadingManageService,
		private checkSkillLvService: checkSkillLvService,
		private errorService: ErrorService,
		public userService: UserService,
	) {
		this.setColDef();
	}

	async ngOnInit() {
		this.is1112 = this.userService.isAuth('is011')|| this.userService.isAuth('is012');
		await this.init();
	}

	refresh(){
		if(this.is1112 == true) return;
		this.searchCondition = {
			departmentId : "",
			officeId : "",
			busyoId : ""
		}
	}
	setColDef(){
		this.columnDefs = [
			{
				headerName: this.translateService.instant("skillSetting.officeName"),
				field: "busyoMei",
				tooltipField: "busyoMei",
				width: 200
			},
			{
				headerName: this.translateService.instant("skillSetting.manual"),
				field: "manual",
				tooltipField: "manual",
				width: 65,
				cellRenderer : 'commonCheckbox',
				cellRendererParams: {field: "manual" , disabled : this.isDisabled, defaultCheck:true ,facingKey:"automatic"}
			},
			{
				headerName: this.translateService.instant("skillSetting.automatic"),
				field: "automatic",
				tooltipField: "automatic",
				width: 65,
				cellRenderer : 'commonCheckbox',
				cellRendererParams: {field: "automatic" , disabled : this.isDisabled,facingKey:"manual"}
			},
			{
				headerName: this.translateService.instant("skillSetting.exeDate"),
				field: "exDate",
				colId: "exDate",
				tooltipField: "exDate",
				width: 90,
				editable:this.isEdit,
				cellEditor : 'exDate',
				cellEditorParams: {
					isEdit : this.isEdit
				},
				singleClickEdit : true,
				cellStyle : (node) => {
					if(this.isEdit){
						if(node.data.manual == '1' || node.data.manual == true || node.data.isEmpty == true){
							return {background:'#e7e7e7',cursor:'not-allowed'}
						}else{
							return {cursor:'text'}
						}
					}
					return {}
				},
				cellRenderer: (node) => {
					let divC = document.createElement('div');
					divC.setAttribute('style',`width:100%;height:25px;line-height:20px;text-align:right;overflow:hidden;`);
					divC.innerText = node.data.exDate;
					try{
						if(node.data.exDate != null && node.data.exDate != ""){
							let extractDate = CommonDate.extracDateStr(node.data.exDate);
							if(extractDate){
								let dateFm = "mm/dd";
								dateFm = dateFm.replace('mm',extractDate.month);
								dateFm = dateFm.replace('dd',extractDate.day);
								divC.innerText = dateFm;
								node.data.exDate = extractDate.month+extractDate.day;
								node.data.invalidDate = false;
							}else{
								node.data.invalidDate = true;
							}

						}
					}catch{
						node.data.invalidDate = true;
					}
					return divC;
				}
			},
			{
				headerName: this.translateService.instant("skillSetting.ntskillUpdate"),
				field: "ntskillUpdate",
				tooltipField: "ntskillUpdate",
				width: 150,
				cellRenderer: (node) => {
					let button = document.createElement('button');
					let divC = document.createElement('div');
					divC.setAttribute('style',`width:100%;height:25px;line-height:25px;text-align:center;overflow:hidden;`)
					divC.appendChild(button);
					button.setAttribute('class','btn btn-default');
					button.setAttribute('style','width:75px')
					button.innerText= this.translateService.instant('skillSetting.update');
					if(this.isEdit == true || (["1",1,true].indexOf(node.data.automatic) > -1 || node.data.isEmpty)){
						button.setAttribute('disabled','true')
					}
					button.addEventListener('click',()=>{
						if(this.isEdit == true){
							return
						}else{
							this.registSchedule(node);
						}
					})
					return divC;
				}
			
			},
			{
				headerName: this.translateService.instant("skillSetting.curPer"),
				field: "currentPeriod",
				tooltipField: "currentPeriod",
				width: 110,
				cellRenderer : (node) => {
					if(node.data.currentPeriod != null && node.data.currentPeriod != ""){
						return `${node.data.currentPeriod}年度3月期`;
					}
					return ''
				},
				// cellRendererParams: {field: "automatic" , disabled : this.isDisabled,facingKey:"manual"}
			},
		]
	}



	async init(){
		let options  = await this.service.getOptions(this.translateService.getDefaultLang());
		if(options.errorCode == null){
			// await this.cleanFK(options,[{root:'departmentList',child:'officeList',key: 'id',keyChild:'parent'},{root:'officeList',child:'busyoList',keyChild:'parent',key: 'id'}]);
			this.options = JSON.parse(JSON.stringify(options.data));
			this.optionsTemp = JSON.parse(JSON.stringify(options.data));
			if(this.is1112 == true){
				this.searchCondition = {
					departmentId : this.options.busyos.bumon,
					officeId : this.options.busyos.jigyosyoNo,
					busyoId : this.options.busyos.busyoNo
				}
				if( 
				 (this.searchCondition.departmentId != null && this.searchCondition.departmentId != "") 
				&& (this.searchCondition.officeId != null && this.searchCondition.officeId != "")
				&& (this.searchCondition.busyoId != null && this.searchCondition.busyoId != "")
				){
					this.onSearch();
				}
			}
		}else{
			this.showErrorMessage(this.getErrorMess(options.errorCode))
		}
	}

	async cleanFK(options,params){
		if(options && params){
			for(let i = 0; i < params.length;i++){
				options.data[params[i].child] = options.data[params[i].child].filter(x=>{return (options.data[params[i].root].map(x=>x[params[i].key])).indexOf(x[params[i].keyChild]) > -1});
			}
		}
	}

	async onSearch(){
		this.isEdit = false;
		this.isDisabled = true;
		this.setColDef();
		let loading = this.loadingService.show();
		let skillSettingReq  = await this.service.getSkillSetting(this.searchCondition,this.translateService.getDefaultLang());
		if(skillSettingReq.dataList.length == 0){
			this.messageService
				.open(
					this.translateService.instant(
						"error.error"
					),
					this.translateService.instant(
						"message.I007"
					),
					0,
					4
				)
				this.show = false;
				loading.destroy();
				return
		}
		loading.destroy();
		this.show = true;
		if(skillSettingReq.errorCode == null){
			if(skillSettingReq.dataList != null){
				skillSettingReq.dataList.map(x=>{x.isEmpty = (x.manual == null && x.automatic == null)})
			}
			this.dataGrid = skillSettingReq.dataList;
			this.mainGrid.setData(this.dataGrid);
		}else{
			this.showErrorMessage(this.getErrorMess(skillSettingReq.errorCode))
		}
	}

	async onEdit(){
		if(this.isEdit){
			this.mainGrid.gridApi.stopEditing();
			let nodes = await this.getNodeGrid();
			for(let i = 0 ; i < nodes.length; i++){
				let item = nodes[i].data;
				let callBack = (params = {
					rowIndex: nodes[i].rowIndex,
					colKey: 'exDate'
				})=>{
					this.mainGrid.gridApi.setFocusedCell(params.rowIndex,params.colKey);
					this.mainGrid.gridApi.startEditingCell(params);
				}
				if([1,'1',true].indexOf(item.automatic) > -1 ){
					if(item.exDate == null || item.exDate == ""){
						this.showErrorMessage('skillSetting.K02',callBack);
						return;
					}else if(item.invalidDate){
						this.showErrorMessage(`skillSetting.K01`,callBack);
						return;
					}
					
				}
			};
			let dataUpdate = this.dataGrid.filter(x=>{return x.isEdit == 1});
			if(dataUpdate && dataUpdate.length){
				let loading = this.loadingService.show();
				let updRes = await this.service.updateSkillSetting(dataUpdate);
				loading.destroy();
				if(updRes.errorCode == null){
					this.showSuccessMessage('I001',()=>{
						this.isEdit = false;
						this.isDisabled = true;
						this.setColDef();
					})
					
				}else{
					this.showErrorMessage(this.getErrorMess(updRes.errorCode))
				}
			}else{
				this.showSuccessMessage('I001',()=>{
					this.isEdit = false;
					this.isDisabled = true;
					this.setColDef();
				})
			}
			
		}else{
			this.isEdit = true;
			this.isDisabled = false;
			this.dataGrid.map(x=>{
				if(x.isEmpty){ x.isEdit = 1;x.manual = 1;x.automatic = 0;x.isEmpty = false}
			})
			this.setColDef();
		}
	}

	async registSchedule(params){
		if(["1",1,true].indexOf(params.data.automatic) > -1) return;
		let busyoNo = params.data.busyoNo;
		let year = params.data.currentPeriod +1;
		let isNull = false;
		if(params.data.currentPeriod == null || params.data.currentPeriod == ''){
			year = (new Date()).getFullYear();
			isNull = true
		}
		year = +year;
		this.showCfMessage(this.translateService.instant('message.Q001').replace("{{currentYear}}",(isNull ? year : year-1)).replace("{{nentYear}}",+year),
			async () =>{
				let loading = this.loadingService.show();
				let registres = await this.service.registNextYearSkill(busyoNo,year);
				loading.destroy();
				if(registres.errorCode == null){
					this.showSuccessMessage("I002");
					params.data.currentPeriod = year;
					params.api.redrawRows();
				}else{
					this.showErrorMessage(this.getErrorMess(registres.errorCode))
				}
			}
		);
	}

	getErrorMess(errorCode){
		switch (errorCode){
			case "E98":
				return "error.databaseError"
			case "E99":
				return "error.systemError"
		}
	}

	showErrorMessage(mess, callBack = null){
		this.messageService
		.open(
			this.translateService.instant("error.error"),
			this.translateService.instant(mess),
			0,
			4
		).pipe(
		take(1))
		.subscribe((x) => {
			if (callBack) {
				callBack();
			}
		});
	}

	showSuccessMessage(mess, callBack = null){
		this.messageService
		.open(
			this.translateService.instant("collaboFramework.collaboDialogTitle.notification"),
			this.translateService.instant(`message.${mess}`),
			0,
			1
		).pipe(
		take(1))
		.subscribe((x) => {
			if (callBack) {
				callBack();
			}
		});
	}

	showCfMessage(mess, callBack = null){
		this.messageService
		.open(
			this.translateService.instant("collaboFramework.collaboDialogTitle.notification"),
			mess,
			1,
			1
		).pipe(
		take(1))
		.subscribe((x) => {
			if(x==0){
				if (callBack) {
					callBack();
				}
			}
		});
	}

	async getNodeGrid(){
		let nodes = [];
		await this.mainGrid.gridApi.forEachNodeAfterFilterAndSort(async node =>{ if(node.data.isEdit == 1) {nodes.push(node)}});
		return nodes;
	}


	onCellEditingStopped(params){
		params.data.isEdit = 1;
		
	}

	onChangedepartment(key,key2){
		if(this.userService.isAuth('is011') || this.userService.isAuth('is012')){
			return ;
		}
		let tempCLone = JSON.parse(JSON.stringify(this.optionsTemp[key]));
		if(this.searchCondition[key2] != null && this.searchCondition[key2] != ""){
			let temp = tempCLone.filter(x=>{return x.parent == this.searchCondition[key2]});
			this.options[key] = temp;
		}else{
			this.options[key] = tempCLone.map(r =>{
				let x = {
					id : r.id,
					name : r.name
				};
				return x;
			}).filter((item, index, self) =>
				self.findIndex(_item =>
					_item.id === item.id
				) === index
			);;
		}
	}
	
}
