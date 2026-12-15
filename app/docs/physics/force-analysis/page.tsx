import DocArticle, { docMetadata } from '@/components/DocArticle'

const PATH = '/docs/physics/force-analysis/'
export const metadata = docMetadata(PATH)

export default function DocPage(): React.ReactElement {
  return <DocArticle path={PATH} />
}
