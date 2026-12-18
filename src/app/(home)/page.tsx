import { PageTop } from '../PageTop'
import { pageMetadata } from '../seo'

export const metadata = pageMetadata({ path: '/', locale: 'en' })

// The address / in English. The layout beside this file draws the page.
export default function Page() {
  return <PageTop />
}
