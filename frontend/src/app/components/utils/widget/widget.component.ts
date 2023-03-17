import { Component , OnInit , Input, Output, EventEmitter, ElementRef } from '@angular/core';

declare var $;

@Component(
  {
    selector : 'widget' ,
    templateUrl : './widget.component.html' ,
    styleUrls : [ './widget.component.css' ]
  }
)
export class WidgetComponent {

   myElement: HTMLElement;

  /**
   * コンテンツ開閉ボタンを表示させるかどうか
   */
  @Input() isShowContentButton : boolean = true;

  @Input() isShowTitle : boolean;

  @Input() isGrid : boolean = false;

  @Input() iswidgetline :boolean = true;
  /**
   * コンテンツを表示させるかどうかのフラグ
   */
  isShowContent : boolean  = true;
  
  isFlex = false;
  constructor(
      elem: ElementRef)
    {
      this.myElement = elem.nativeElement;

      if($(this.myElement).hasClass("flexWidget")){
        this.isFlex = true;
      }
    }

  /**
   * コンテンツ展開イベント
   * ▲▼でコンテンツの表示非表示を切り替える
   * @param isShowContent コンテンツを表示させるかどうか 
   */
  onShowContent( isShowContent : boolean ) : void {
    this.isShowContent = isShowContent;

    if(this.isFlex){
      if(isShowContent){      
        $(this.myElement).removeClass("flexWidgetReset");
      }else{
        $(this.myElement).addClass("flexWidgetReset");    
      }
    }    
  }

}
