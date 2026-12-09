import { Footer } from '@wix/origami-system-components/Footer'
import { FooterSection } from '@wix/origami-system-components/FooterSection'
import { WRichText } from '@origami-wrappers/wixEditorElements/wrichtext'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'

export const Structure = ({ id, className }) => (
    <Footer id={id} className={className}>
        <FooterSection id="comp-kbgakgyt" className="comp-kbgakgyt">
            <InternalContainer
                id="comp-mdr13kdg"
                className="comp-mdr13kdg"
                backgroundLayer={[<Background id="comp-mdr17w8k" className="comp-mdr17w8k" />]}
            >
                <WRichText
                    id="comp-mu1b192l"
                    className="comp-mu1b192l"
                    richText={{
                        id: 'dataItem-mu1b192z',
                        html: '<p>&copy; 2026 Sadiq Sadiqli. Bütün hüquqlar qorunur.</p>',
                    }}
                />
            </InternalContainer>
        </FooterSection>
    </Footer>
)
