import DocArticle, { docMetadata } from '@/components/DocArticle'

const PATH = '/docs/engine-configuration/'
export const metadata = docMetadata(PATH)

export default function DocPage(): React.ReactElement {
  return <DocArticle path={PATH} />
}
