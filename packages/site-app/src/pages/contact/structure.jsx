import Footer_kbgakgyt from '../../global/components/Footer_kbgakgyt'
import Header_mb7ogqqn from '../../global/components/Header_mb7ogqqn'
import { Page } from '@wix/origami-system-components/Page'
import { Section } from '@wix/origami-system-components/Section'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'
import { WRichText } from '@origami-wrappers/wixEditorElements/wrichtext'
import { Button } from '@origami-wrappers/wixEditorElements/button'
import { BoxContainer } from '@origami-wrappers/wixEditorElements/boxcontainer'

export const Structure = () => (
    <Page
        id="pgcontact"
        className="pgcontact"
        data={{"type":"Page","id":"pgcontact","title":"Əlaqə","hideTitle":true,"icon":"","descriptionSEO":"","metaKeywordsSEO":"","pageTitleSEO":"Əlaqə – Sadiq Sadiqli","hidePage":false,"underConstruction":false,"tpaApplicationId":0,"pageSecurity":{"requireLogin":false},"pageBackgrounds":{"desktop":{"custom":true,"ref":{"type":"BackgroundMedia","color":"{color_11}","alignType":"top","fittingType":"fill","scrollType":"fixed"},"isPreset":true},"mobile":{"custom":true,"ref":{"type":"BackgroundMedia","color":"{color_11}","alignType":"top","fittingType":"fill","scrollType":"fixed","colorOverlay":"","colorOverlayOpacity":0},"isPreset":true,"mediaSizing":"viewport"}},"translationData":{"uriSEOTranslated":false},"ignoreBottomBottomAnchors":true,"ogImage":"","pageUriSEO":"contact"}}
        header={<Header_mb7ogqqn id="comp-mb7ogqrp" className="comp-mb7ogqrp" />}
        footer={<Footer_kbgakgyt id="comp-kbgakxmn" className="comp-kbgakxmn" />}
        backgroundLayer={[<Background id="comp-muxt9fxx" className="comp-muxt9fxx" />]}
    >
        <Section id="ct-sec" className="ct-sec">
            <InternalContainer id="ct-sec-ic" className="ct-sec-ic" backgroundLayer={[<Background id="ct-sec-bg" className="ct-sec-bg" />]}>
<BoxContainer id="ct-main" className="ct-main" children={
<InternalContainer id="ct-main-ic" className="ct-main-ic" backgroundLayer={[<Background id="ct-main-bg" className="ct-main-bg" />]}>
<WRichText id="ct-main-h" className="ct-main-h" richText={{ id: 'dataItem-ct-main-h', type: 'Builder.RichText', html: "<h2>Birlikdə işləyək</h2>" }} />
<WRichText id="ct-main-p" className="ct-main-p" richText={{ id: 'dataItem-ct-main-p', type: 'Builder.RichText', html: "<p>Layihəniz haqqında qısa məlumat yazın, 24 saat ərzində geri dönüş edim.</p>" }} />
<Button id="ct-main-b1" className="ct-main-b1" label={"WhatsApp ilə yaz"} link={{"type":"ExternalLink","id":"dataItem-ctlink1","url":"https://wa.me/994998897900","target":"_blank"}} />
<Button id="ct-main-b2" className="ct-main-b2" label={"E-poçt göndər"} link={{"type":"EmailLink","id":"dataItem-ctlink2","recipient":"salam@adiniz.az","subject":""}} />
</InternalContainer>
} />
<BoxContainer id="ct-info" className="ct-info" children={
<InternalContainer id="ct-info-ic" className="ct-info-ic" backgroundLayer={[<Background id="ct-info-bg" className="ct-info-bg" />]}>
<WRichText id="ct-info-t" className="ct-info-t" richText={{ id: 'dataItem-ct-info-t', type: 'Builder.RichText', html: "<h3>Birbaşa Əlaqə</h3>" }} />
<WRichText id="ct-info-e" className="ct-info-e" richText={{ id: 'dataItem-ct-info-e', type: 'Builder.RichText', html: "<p>E-poçt: salam@adiniz.az</p>" }} />
<WRichText id="ct-info-w" className="ct-info-w" richText={{ id: 'dataItem-ct-info-w', type: 'Builder.RichText', html: "<p>WhatsApp: +994 99 889 79 00</p>" }} />
<WRichText id="ct-info-m" className="ct-info-m" richText={{ id: 'dataItem-ct-info-m', type: 'Builder.RichText', html: "<p>Məkan: Bakı, Azərbaycan</p>" }} />
</InternalContainer>
} />
            </InternalContainer>
        </Section>
    </Page>
)
