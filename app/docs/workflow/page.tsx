import DocArticle, { docMetadata } from '@/components/DocArticle'

const PATH = '/docs/workflow/'
export const metadata = docMetadata(PATH)

export default function DocPage(): React.ReactElement {
  return <DocArticle path={PATH} />
}
