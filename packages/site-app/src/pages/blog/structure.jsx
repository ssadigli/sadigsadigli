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
        id="pgblog"
        className="pgblog"
        data={{"type":"Page","id":"pgblog","title":"Bloq","hideTitle":true,"icon":"","descriptionSEO":"","metaKeywordsSEO":"","pageTitleSEO":"Bloq – Sadiq Sadiqli","hidePage":false,"underConstruction":false,"tpaApplicationId":0,"pageSecurity":{"requireLogin":false},"pageBackgrounds":{"desktop":{"custom":true,"ref":{"type":"BackgroundMedia","color":"{color_11}","alignType":"top","fittingType":"fill","scrollType":"fixed"},"isPreset":true},"mobile":{"custom":true,"ref":{"type":"BackgroundMedia","color":"{color_11}","alignType":"top","fittingType":"fill","scrollType":"fixed","colorOverlay":"","colorOverlayOpacity":0},"isPreset":true,"mediaSizing":"viewport"}},"translationData":{"uriSEOTranslated":false},"ignoreBottomBottomAnchors":true,"ogImage":"","pageUriSEO":"blog"}}
        header={<Header_mb7ogqqn id="comp-mb7ogqrp" className="comp-mb7ogqrp" />}
        footer={<Footer_kbgakgyt id="comp-kbgakxmn" className="comp-kbgakxmn" />}
        backgroundLayer={[<Background id="comp-muxt9fxx" className="comp-muxt9fxx" />]}
    >
        <Section id="bl-sec" className="bl-sec">
            <InternalContainer id="bl-sec-ic" className="bl-sec-ic" backgroundLayer={[<Background id="bl-sec-bg" className="bl-sec-bg" />]}>
<BoxContainer id="bl-b1" className="bl-b1" children={
<InternalContainer id="bl-b1-ic" className="bl-b1-ic" backgroundLayer={[<Background id="bl-b1-bg" className="bl-b1-bg" />]}>
<WRichText id="bl-b1-badge" className="bl-b1-badge" richText={{ id: 'dataItem-bl-b1-badge', type: 'Builder.RichText', html: "<p>Dizayn</p>" }} />
<WRichText id="bl-b1-t" className="bl-b1-t" richText={{ id: 'dataItem-bl-b1-t', type: 'Builder.RichText', html: "<h3>2026-cı ildə Bento Grid niyə bu qədər populyardır?</h3>" }} />
<WRichText id="bl-b1-p" className="bl-b1-p" richText={{ id: 'dataItem-bl-b1-p', type: 'Builder.RichText', html: "<p>Məlumatı kiçik, oxunaqlı və balanslı bloklara bölməyin istifadəçi diqqətinə təsiri.</p>" }} />
</InternalContainer>
} />
<BoxContainer id="bl-b2" className="bl-b2" children={
<InternalContainer id="bl-b2-ic" className="bl-b2-ic" backgroundLayer={[<Background id="bl-b2-bg" className="bl-b2-bg" />]}>
<WRichText id="bl-b2-badge" className="bl-b2-badge" richText={{ id: 'dataItem-bl-b2-badge', type: 'Builder.RichText', html: "<p>Texnologiya</p>" }} />
<WRichText id="bl-b2-t" className="bl-b2-t" richText={{ id: 'dataItem-bl-b2-t', type: 'Builder.RichText', html: "<h3>Sürətli veb sayt üçün 5 əsas qayda</h3>" }} />
<WRichText id="bl-b2-p" className="bl-b2-p" richText={{ id: 'dataItem-bl-b2-p', type: 'Builder.RichText', html: "<p>Şəkil optimizasiyası, təmiz kod və minimal animasiyalarla performansı artırmaq.</p>" }} />
</InternalContainer>
} />
            </InternalContainer>
        </Section>
    </Page>
)
