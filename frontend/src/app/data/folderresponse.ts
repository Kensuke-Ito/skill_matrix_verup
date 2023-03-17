/** フォルダ系レスポンス */
export class FolderResponse {
	Name: string;
    Files: string[];
    SubFolders:FolderResponse[]
}
