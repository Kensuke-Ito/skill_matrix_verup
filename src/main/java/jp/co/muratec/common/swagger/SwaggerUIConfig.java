package jp.co.muratec.common.swagger;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.context.annotation.Profile;
import springfox.documentation.builders.ApiInfoBuilder;
import springfox.documentation.builders.PathSelectors;
//import springfox.documentation.builders.RequestHandlerSelectors;
import springfox.documentation.service.ApiInfo;
import springfox.documentation.spi.DocumentationType;
import springfox.documentation.spring.web.plugins.Docket;
import springfox.documentation.swagger2.annotations.EnableSwagger2;
//import springfox.documentation.service.Tag;


/**
 * API仕様書自動生成時のページ分け設定
 * (開発時のみ有効)
 */
@Profile("devCRE")
@Configuration
@EnableSwagger2
public class SwaggerUIConfig {
    
    @Bean
    public Docket csg() {
        return createDocket(
                "CSG_APIs",
                "作業ガイドラインシステムで作成したAPI全件(framework関連のものは除く)",
                "0_CSG_All",
                "^(?!.*/api/auth).*(?=/api).*$",
                "1.0"
            );
    }

    @Bean
    public Docket skillEdit() {
        return createDocket(
                "skillEdit", 
                "個人スキル入力+被評価者検索", 
                "1_個人スキル入力", 
                "^(/api/dialogs/evaledUser|/api/userSkill).*$",
                "1.0"
            );
    }

    @Bean
    public Docket checker() {
        return createDocket(
                "DataChecker", 
                "目標設定確認+スキルレベル確認", 
                "1_目標/スキルLv確認", 
                "^(/api/checker).*$",
                "1.0"
            );
    }
    
    @Bean
    public Docket manage() {
        return createDocket(
                "Manage", 
                "管理用マスタ", 
                "1_管理用マスタ", 
                "^(/api/manage).*$",
                "1.0"
            );
    }
        
    @Bean
    public Docket manual() {
        return createDocket(
                "Manual", 
                "マニュアル管理・参照", 
                "1_マニュアル管理・参照", 
                "^(/api/dialogs/manual).*$",
                "1.0"
            );
    }
    @Bean
    public Docket skillTargetBusyo() {
        return createDocket(
                "SkillTargetBusyo", 
                "フラグ(スキル対象拠点部署設定)", 
                "1_フラグ(スキル対象拠点部署設定)", 
                "^(/api/dialogs/skillTargetBusyo).*$",
                "1.0"
            );
    }

    @Bean
    public Docket framework() {
        return createDocket(
                "framework_APIs",
                "コラボフレームワーク関連API(認証・エラー)",
                "8_framework",
                "^(/login/auth|/api/auth|/autherror|/error).*$",
                "1.0"
            );
    }

	@Bean
    public Docket all() {
        return createDocket(
                "all_APIs", 
                "API全件", 
                "9_all",
                "1.0"
            );
    }



    /**
     * Docketを作成
     * @param title
     * @param description
     * @param groupName プルダウンメニューに表示する、グループ名称
     * @param regex プルダウンに対応するAPIを正規表現で指定
     * @param version
     * @return 生成したDocketオブジェクト
     */
    private Docket createDocket(String title, String description, String groupName, String regex, String version) {
        return new Docket(DocumentationType.SWAGGER_2)
                .groupName(groupName)
                .select()
                .paths(PathSelectors.regex(regex))
                .build()
                .apiInfo(apiinfo(title,description, version));
    }

    /**
     * Docketを作成
     * @param title
     * @param description
     * @param groupName
     * @param version
     * @return 生成したDocketオブジェクト
     */
    private Docket createDocket(String title, String description, String groupName, String version) {
        return new Docket(DocumentationType.SWAGGER_2)
                .groupName(groupName)
                .select()
                .build()
                .apiInfo(apiinfo(title,description, version));
    }

    private ApiInfo apiinfo(String title, String description, String version) {
        return new ApiInfoBuilder()
                .title(title)
                .description(description)
                .version(version)
                .build();
    }



}
