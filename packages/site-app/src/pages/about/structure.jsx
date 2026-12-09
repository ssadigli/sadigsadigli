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
        id="pgabout"
        className="pgabout"
        data={{"type":"Page","id":"pgabout","title":"Haqqımda","hideTitle":true,"icon":"","descriptionSEO":"","metaKeywordsSEO":"","pageTitleSEO":"Haqqımda – Sadiq Sadiqli","hidePage":false,"underConstruction":false,"tpaApplicationId":0,"pageSecurity":{"requireLogin":false},"pageBackgrounds":{"desktop":{"custom":true,"ref":{"type":"BackgroundMedia","color":"{color_11}","alignType":"top","fittingType":"fill","scrollType":"fixed"},"isPreset":true},"mobile":{"custom":true,"ref":{"type":"BackgroundMedia","color":"{color_11}","alignType":"top","fittingType":"fill","scrollType":"fixed","colorOverlay":"","colorOverlayOpacity":0},"isPreset":true,"mediaSizing":"viewport"}},"translationData":{"uriSEOTranslated":false},"ignoreBottomBottomAnchors":true,"ogImage":"","pageUriSEO":"about"}}
        header={<Header_mb7ogqqn id="comp-mb7ogqrp" className="comp-mb7ogqrp" />}
        footer={<Footer_kbgakgyt id="comp-kbgakxmn" className="comp-kbgakxmn" />}
        backgroundLayer={[<Background id="comp-muxt9fxx" className="comp-muxt9fxx" />]}
    >
        <Section id="ab-sec" className="ab-sec">
            <InternalContainer id="ab-sec-ic" className="ab-sec-ic" backgroundLayer={[<Background id="ab-sec-bg" className="ab-sec-bg" />]}>
<BoxContainer id="ab-hero" className="ab-hero" children={
<InternalContainer id="ab-hero-ic" className="ab-hero-ic" backgroundLayer={[<Background id="ab-hero-bg" className="ab-hero-bg" />]}>
<WRichText id="ab-hero-badge" className="ab-hero-badge" richText={{ id: 'dataItem-ab-hero-badge', type: 'Builder.RichText', html: "<p>Haqqımda</p>" }} />
<WRichText id="ab-hero-h" className="ab-hero-h" richText={{ id: 'dataItem-ab-hero-h', type: 'Builder.RichText', html: "<h2>Mən Sadiq Sadiqliyəm: web developer və SMM mütəxəssisi.</h2>" }} />
<WRichText id="ab-hero-p" className="ab-hero-p" richText={{ id: 'dataItem-ab-hero-p', type: 'Builder.RichText', html: "<p>Dizayn və texnologiyanın kəsişməsində işləyirəm. Məqsədim mürəkkəb ideyaları sadə, aydın və estetik rəqəmsal məhsullara çevirməkdir. Hər bir layihədə həm vizual zövqü, həm də biznes nəticələrini ön planda tuturam.</p>" }} />
</InternalContainer>
} />
<BoxContainer id="ab-skills" className="ab-skills" children={
<InternalContainer id="ab-skills-ic" className="ab-skills-ic" backgroundLayer={[<Background id="ab-skills-bg" className="ab-skills-bg" />]}>
<WRichText id="ab-skills-t" className="ab-skills-t" richText={{ id: 'dataItem-ab-skills-t', type: 'Builder.RichText', html: "<h3>Əsas Bacarıqlar</h3>" }} />
<WRichText id="ab-skills-p" className="ab-skills-p" richText={{ id: 'dataItem-ab-skills-p', type: 'Builder.RichText', html: "<p>Figma, Wix Studio, HTML/CSS/JS, UI Sistemləri, Brendinq, SMM Strategiya.</p>" }} />
</InternalContainer>
} />
            </InternalContainer>
        </Section>
    </Page>
)
