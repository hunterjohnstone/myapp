import { PageTop } from '../../../PageTop'
import { pageMetadata } from '../../../seo'

export const metadata = pageMetadata({ path: '/projects', locale: 'es' })

// The address /es/projects. The layout two folders up draws the page.
export default function Page() {
  return <PageTop />
}
