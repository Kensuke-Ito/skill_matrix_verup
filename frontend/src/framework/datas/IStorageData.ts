/******************
Author: Satoshi Ito
******************/

export interface IStorageData {
	setVersion(version: number): void;
	getVersion(): number;
}