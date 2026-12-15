import DocArticle, { docMetadata } from '@/components/DocArticle'

const PATH = '/docs/physics/volumetric-efficiency/'
export const metadata = docMetadata(PATH)

export default function DocPage(): React.ReactElement {
  return <DocArticle path={PATH} />
}
