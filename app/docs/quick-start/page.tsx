import DocArticle, { docMetadata } from '@/components/DocArticle'

const PATH = '/docs/quick-start/'
export const metadata = docMetadata(PATH)

export default function DocPage(): React.ReactElement {
  return <DocArticle path={PATH} />
}
