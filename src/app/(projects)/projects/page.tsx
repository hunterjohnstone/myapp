import { PageTop } from '../../PageTop'
import { pageMetadata } from '../../seo'

export const metadata = pageMetadata({ path: '/projects', locale: 'en' })

// The address /projects. The layout one folder up draws the page.
export default function Page() {
  return <PageTop />
}
