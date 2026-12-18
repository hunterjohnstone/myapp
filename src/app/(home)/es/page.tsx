import { PageTop } from '../../PageTop'
import { pageMetadata } from '../../seo'

export const metadata = pageMetadata({ path: '/', locale: 'es' })

// The address /es. The layout one folder up draws the page.
export default function Page() {
  return <PageTop />
}
