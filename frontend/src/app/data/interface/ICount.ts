export interface ICount<T = any> {
	count: number;
	statusCd: string;
	dataList: T[];
	data: T;
}