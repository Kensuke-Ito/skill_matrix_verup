import { Injectable } from "@angular/core";
import { AuthRole, Authority } from "@app/data/authority";
import { environment } from "environments/environment";

@Injectable()
export class AuthorityService {
	/**
	 * 0:権限なし
	 * 1:権限あり
	 */
	private authRole: AuthRole = {
		CSG_WORKGUIDEKNR_001: {
			authTopPage: 1,
			authEditSkillMyself: 1,
			authEditSkillOthers: 0,
			authEditSkillExport: 1,
			authEditSkillImport: 1,
		
			authCheckTarget: 0,
			authCheckSkillLevel: 0,
		
			authManage: 0,
			authManageSkill: 0,
			authManageLevel: 0,
			authManageEval: 0,
			authManageSyain: 0,
			authManagePartner: 0,
			authManageLocation: 0,
			authManageColumn: 0,
			authSkillSetting : 0,
			authExImSkill : 0
		},
		CSG_WORKGUIDEKNR_002: {
			authTopPage: 1,
			authEditSkillMyself: 1,
			authEditSkillOthers: 1,
			authEditSkillExport: 1,
			authEditSkillImport: 1,
		
			authCheckTarget: 0,
			authCheckSkillLevel: 0,
		
			authManage: 0,
			authManageSkill: 0,
			authManageLevel: 0,
			authManageEval: 0,
			authManageSyain: 0,
			authManagePartner: 0,
			authManageLocation: 0,
			authManageColumn: 0,
			authSkillSetting : 0,
			authExImSkill : 0
		},

		CSG_WORKGUIDEKNR_011: {
			authTopPage: 1,
			authEditSkillMyself: 1,
			authEditSkillOthers: 1,
			authEditSkillExport: 1,
			authEditSkillImport: 1,
		
			authCheckTarget: 1,
			authCheckSkillLevel: 1,
		
			authManage: 0,
			authManageSkill: 0,
			authManageLevel: 0,
			authManageEval: 0,
			authManageSyain: 0,
			authManagePartner: 0,
			authManageLocation: 0,
			authManageColumn: 0,
			authSkillSetting : 1,
			authExImSkill : 1,
			is011 : 1
		},
		CSG_WORKGUIDEKNR_012: {
			authTopPage: 1,
			authEditSkillMyself: 1,
			authEditSkillOthers: 1,
			authEditSkillExport: 1,
			authEditSkillImport: 1,
		
			authCheckTarget: 1,
			authCheckSkillLevel: 1,
		
			authManage: 0,
			authManageSkill: 0,
			authManageLevel: 0,
			authManageEval: 0,
			authManageSyain: 0,
			authManagePartner: 0,
			authManageLocation: 0,
			authManageColumn: 0,
			authSkillSetting : 1,
			authExImSkill : 1,
			is012 : 1
		},
		CSG_WORKGUIDEKNR_021: {
			authTopPage: 1,
			authEditSkillMyself: 1,
			authEditSkillOthers: 0,
			authEditSkillExport: 0,
			authEditSkillImport: 0,
		
			authCheckTarget: 0,
			authCheckSkillLevel: 0,
		
			authManage: 0,
			authManageSkill: 0,
			authManageLevel: 0,
			authManageEval: 0,
			authManageSyain: 0,
			authManagePartner: 0,
			authManageLocation: 0,
			authManageColumn: 0,
			authSkillSetting : 0,
			authExImSkill : 0
		},
		CSG_WORKGUIDEKNR_091: {
			authTopPage: 1,
			authEditSkillMyself: 1,
			authEditSkillOthers: 1,
			authEditSkillExport: 1,
			authEditSkillImport: 1,
		
			authCheckTarget: 1,
			authCheckSkillLevel: 1,
		
			authManage: 1,
			authManageSkill: 1,
			authManageLevel: 1,
			authManageEval: 1,
			authManageSyain: 1,
			authManagePartner: 1,
			authManageLocation: 1,
			authManageColumn: 1,
			authSkillSetting : 1,
			authExImSkill : 1
		},
		CSG_WORKGUIDEKNR_092: {
			authTopPage: 1,
			authEditSkillMyself: 1,
			authEditSkillOthers: 1,
			authEditSkillExport: 1,
			authEditSkillImport: 1,
		
			authCheckTarget: 1,
			authCheckSkillLevel: 1,
		
			authManage: 1,
			authManageSkill: 1,
			authManageLevel: 1,
			authManageEval: 1,
			authManageSyain: 1,
			authManagePartner: 1,
			authManageLocation: 1,
			authManageColumn: 1,
			authSkillSetting : 1,
			authExImSkill : 1
		}
	};

	constructor() {}

	/**
	 * ユーザが複数ロールを持つ場合に、
	 * ユーザー用の最大値権限一覧を生成する
	 *
	 * @param userAuth ユーザーの権限ロール名配列
	 * @returns Authority ユーザーが持つ最大値の権限
	 */
	public generateUserAuth(userAuth: string[]): Authority {
		let userRole: Authority = {
			authTopPage: 0,
			authEditSkillMyself: 0,
			authEditSkillOthers: 0,
			authEditSkillExport: 0,
			authEditSkillImport: 0,
		
			authCheckTarget: 0,
			authCheckSkillLevel: 0,

			authManage: 0,
			authManageSkill: 0,
			authManageLevel: 0,
			authManageEval: 0,
			authManageSyain: 0,
			authManagePartner: 0,
			authManageLocation: 0,
			authManageColumn: 0,
			authSkillSetting : 0,
			authExImSkill : 0,
			is011 : 0,
			is012 : 0
		};
		const authkeylist = Object.keys(userRole);
		userAuth.forEach(element => {
			authkeylist.forEach(keyList => {
				if (userRole[keyList] < this.authRole[element][keyList]) {
					userRole[keyList] = this.authRole[element][keyList];
				}
			});
		});
		return userRole;
	}

	/**
	 * 指定された権限のY/Nを返却
	 *
	 * @param authName 権限名
	 * @param kbnName  区分名
	 * @param isEditable 編集権限？
	 *
	 * @returns boolean
	 */
	public isAuthbyRole(authName: string, kbnName: string, isEditable: boolean): boolean {
		if (this.authRole[authName]) {
			if (this.authRole[authName][kbnName]) {
				return this.authRole[authName][kbnName] >= (isEditable ? 2 : 1) ? true : false;
			}
		}
		return false;
	}
}
