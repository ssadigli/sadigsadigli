import { Header } from '@wix/origami-system-components/Header'
import { HeaderSection } from '@wix/origami-system-components/HeaderSection'
import { Menu } from '@origami-wrappers/wixEditorElements/menu'
import { Button } from '@origami-wrappers/wixEditorElements/button'
import { Background } from '@origami-wrappers/wixSystemElements/background'
import InternalContainer from '@wix/origami-system-components/InternalContainer'
import { media } from '@wix/sdk'
import { svg } from '@wix/origami-runtime'
import ThemeToggle from '@site/site-code/ThemeToggle'
import CalcLink from '@site/site-code/CalcLink'
import CUSTOM_MAIN_MENU from '../../../global/menus/CUSTOM_MAIN_MENU'

export const Structure = ({ id, className }) => (
    <Header id={id} className={className}>
        {/** @name "Header" */}
        <HeaderSection id="comp-mb7ogqqn" className="comp-mb7ogqqn">
            <InternalContainer
                id="comp-mdr142kt"
                className="comp-mdr142kt"
                backgroundLayer={[<Background id="comp-mlj8v94e" className="comp-mlj8v94e" />]}
            >
                <Button id="comp-mvjn9k3a" className="comp-mvjn9k3a" label={'Sadiq Sadiqli'} link={{ target: '_self', href: '/' }} />
                <Menu
                    id="comp-mu1byz6d"
                    className="comp-mu1byz6d"
                    elementProps={{
                        hamburgerMenu: {
                            content: <InternalContainer id="comp-mu1byz6q2" className="comp-mu1byz6q2" />,
                            headerContent: <InternalContainer id="comp-mu1byz6q3" className="comp-mu1byz6q3" />,
                            elementProps: {
                                hamburgerCloseButton: {
                                    elementProps: {
                                        animatedIcon: {
                                            svg: svg(
                                                media.getShapeUrl('wix:image://v1/d9aa4ba7d4cf439eae572bd0a2037a9a.svg')
                                                    .url,
                                                'd9aa4ba7d4cf439eae572bd0a2037a9a.svg'
                                            ),
                                            svgLastAnimatedSelected: svg(
                                                media.getShapeUrl(
                                                    'wix:image://v1/11062b_702fac46ae484fc083b1aebda93bf545.svg'
                                                ).url,
                                                '11062b_702fac46ae484fc083b1aebda93bf545.svg'
                                            ),
                                            svgLastStaticSelected: svg(
                                                media.getShapeUrl('wix:image://v1/d9aa4ba7d4cf439eae572bd0a2037a9a.svg')
                                                    .url,
                                                'd9aa4ba7d4cf439eae572bd0a2037a9a.svg'
                                            ),
                                        },
                                    },
                                },
                            },
                        },
                        navbar: { items: CUSTOM_MAIN_MENU.items },
                        hamburgerOpenButton: {
                            elementProps: {
                                animatedIcon: {
                                    duration: 0.2,
                                    svg: svg(
                                        media.getShapeUrl('wix:image://v1/11062b_4cb5ca8da52a4e1d918eda029ba01205.svg')
                                            .url,
                                        '11062b_4cb5ca8da52a4e1d918eda029ba01205.svg'
                                    ),
                                    svgCustomAnimationSelected: svg(
                                        media.getShapeUrl('wix:image://v1/82fcd3_366fa2d88c2d4f00bca188880220525d.svg')
                                            .url,
                                        '82fcd3_366fa2d88c2d4f00bca188880220525d.svg'
                                    ),
                                    svgLastStaticSelected: svg(
                                        media.getShapeUrl('wix:image://v1/11062b_4cb5ca8da52a4e1d918eda029ba01205.svg')
                                            .url,
                                        '11062b_4cb5ca8da52a4e1d918eda029ba01205.svg'
                                    ),
                                    svgLastAnimatedSelected: svg(
                                        media.getShapeUrl('wix:image://v1/82fcd3_366fa2d88c2d4f00bca188880220525d.svg')
                                            .url,
                                        '82fcd3_366fa2d88c2d4f00bca188880220525d.svg'
                                    ),
                                    svgCustomAnimationStart: svg(
                                        media.getShapeUrl('wix:image://v1/82fcd3_721d0e93e6824fe1a0ecc922c651afc4.svg')
                                            .url,
                                        '82fcd3_721d0e93e6824fe1a0ecc922c651afc4.svg'
                                    ),
                                    svgCustomAnimationEnd: svg(
                                        media.getShapeUrl('wix:image://v1/82fcd3_440e71671a8d42c0b224f11e366d98c0.svg')
                                            .url,
                                        '82fcd3_440e71671a8d42c0b224f11e366d98c0.svg'
                                    ),
                                },
                            },
                        },
                    }}
                />
                <ThemeToggle id="comp-themetoggle" className="comp-themetoggle" />
                <CalcLink id="comp-calclink" className="comp-calclink" link={{ target: '_self', href: '/calculator' }} />
            </InternalContainer>
        </HeaderSection>
    </Header>
)
