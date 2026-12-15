import DocArticle, { docMetadata } from '@/components/DocArticle'

const PATH = '/docs/interpreting-results/'
export const metadata = docMetadata(PATH)

export default function DocPage(): React.ReactElement {
  return <DocArticle path={PATH} />
}
