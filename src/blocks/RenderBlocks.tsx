import React, { Fragment } from 'react'

import type { Page } from '@/payload-types'

import { ArchiveBlock } from '@/blocks/ArchiveBlock/Component'
import { CallToActionBlock } from '@/blocks/CallToAction/Component'
import { ContentBlock } from '@/blocks/Content/Component'
import { FormBlock } from '@/blocks/Form/Component'
import { MediaBlock } from '@/blocks/MediaBlock/Component'
import { HeroSliderBlock } from '@/blocks/HeroSlider/Component'
import { ServicesBlock } from '@/blocks/Services/Component'
import { PoliciesBlock } from '@/blocks/Policies/Component'
import { WhyUsBlock } from '@/blocks/WhyUs/Component'
import { NewsBlock } from '@/blocks/News/Component'
import { PricingTableBlock } from '@/blocks/PricingTable/Component'
import { FAQAccordionBlock } from '@/blocks/FAQAccordion/Component'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const blockComponents: Record<string, React.ComponentType<any>> = {
  archive: ArchiveBlock,
  content: ContentBlock,
  cta: CallToActionBlock,
  formBlock: FormBlock,
  mediaBlock: MediaBlock,
  heroSlider: HeroSliderBlock,
  services: ServicesBlock,
  policies: PoliciesBlock,
  whyUs: WhyUsBlock,
  news: NewsBlock,
  pricingTable: PricingTableBlock,
  faqAccordion: FAQAccordionBlock,
}

// Các khối này tự lo khoảng cách và chiều ngang, nên hiện sát nhau
const fullWidthBlocks = ['heroSlider', 'services', 'policies', 'whyUs', 'news', 'pricingTable', 'faqAccordion']

export const RenderBlocks: React.FC<{
  blocks?: NonNullable<Page['layout']>[number][] | null
}> = (props) => {
  const { blocks } = props

  if (!blocks || !Array.isArray(blocks) || blocks.length === 0) return null

  return (
    <Fragment>
      {blocks.map((block, index) => {
        const { blockType } = block
        const Block = blockType ? blockComponents[blockType] : undefined

        if (!Block) return null

        if (fullWidthBlocks.includes(blockType)) {
          return <Block key={index} {...block} />
        }

        return (
          <div className="my-16" key={index}>
            <Block {...block} disableInnerContainer />
          </div>
        )
      })}
    </Fragment>
  )
}