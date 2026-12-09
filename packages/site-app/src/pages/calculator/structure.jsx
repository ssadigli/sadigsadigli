import Footer_kbgakgyt from '../../global/components/Footer_kbgakgyt'
import Header_mb7ogqqn from '../../global/components/Header_mb7ogqqn'
import { Page } from '@wix/origami-system-components/Page'
import { Section } from '@wix/origami-system-components/Section'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'
import { WRichText } from '@origami-wrappers/wixEditorElements/wrichtext'
import { Button } from '@origami-wrappers/wixEditorElements/button'
import { BoxContainer } from '@origami-wrappers/wixEditorElements/boxcontainer'
import PriceCalculator from '@site/site-code/PriceCalculator'

export const Structure = () => (
    <Page
        id="pgcalculator"
        className="pgcalculator"
        data={{"type":"Page","id":"pgcalculator","title":"Kalkulyator","hideTitle":true,"icon":"","descriptionSEO":"","metaKeywordsSEO":"","pageTitleSEO":"Qiymət kalkulyatoru – Sadiq Sadiqli","hidePage":false,"underConstruction":false,"tpaApplicationId":0,"pageSecurity":{"requireLogin":false},"pageBackgrounds":{"desktop":{"custom":true,"ref":{"type":"BackgroundMedia","color":"{color_11}","alignType":"top","fittingType":"fill","scrollType":"fixed"},"isPreset":true},"mobile":{"custom":true,"ref":{"type":"BackgroundMedia","color":"{color_11}","alignType":"top","fittingType":"fill","scrollType":"fixed","colorOverlay":"","colorOverlayOpacity":0},"isPreset":true,"mediaSizing":"viewport"}},"translationData":{"uriSEOTranslated":false},"ignoreBottomBottomAnchors":true,"ogImage":"","pageUriSEO":"calculator"}}
        header={<Header_mb7ogqqn id="comp-mb7ogqrp" className="comp-mb7ogqrp" />}
        footer={<Footer_kbgakgyt id="comp-kbgakxmn" className="comp-kbgakxmn" />}
        backgroundLayer={[<Background id="comp-muxt9fxx" className="comp-muxt9fxx" />]}
    >
        <Section id="ca-sec" className="ca-sec">
            <InternalContainer id="ca-sec-ic" className="ca-sec-ic" backgroundLayer={[<Background id="ca-sec-bg" className="ca-sec-bg" />]}>
<BoxContainer id="ca-head" className="ca-head" children={
<InternalContainer id="ca-head-ic" className="ca-head-ic">
<WRichText id="ca-head-badge" className="ca-head-badge" richText={{ id: 'dataItem-ca-head-badge', type: 'Builder.RichText', html: "<p>Onlayn Qiymət Kalkulyatoru</p>" }} />
<WRichText id="ca-head-h" className="ca-head-h" richText={{ id: 'dataItem-ca-head-h', type: 'Builder.RichText', html: "<h2>Xidmət paketini özünüz qurun</h2>" }} />
<WRichText id="ca-head-p" className="ca-head-p" richText={{ id: 'dataItem-ca-head-p', type: 'Builder.RichText', html: "<p>Ehtiyaclarınıza uyğun parametrləri seçin, təxmini bazar qiymətini və endirimi dərhal görün.</p>" }} />
</InternalContainer>
} />
<BoxContainer id="ca-calc" className="ca-calc" children={
<InternalContainer id="ca-calc-ic" className="ca-calc-ic">
<PriceCalculator id="ca-calc-widget" className="ca-calc-widget" />
</InternalContainer>
} />
            </InternalContainer>
        </Section>
    </Page>
)
