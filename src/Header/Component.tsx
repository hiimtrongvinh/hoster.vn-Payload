import { HeaderClient } from './Component.client'
import { getCachedGlobal } from '@/utilities/getGlobals'
import React from 'react'

export async function Header() {
  let headerData = null
  try {
    headerData = await getCachedGlobal('header', 1)()
  } catch {
    headerData = null
  }

  return <HeaderClient data={headerData} />
}
