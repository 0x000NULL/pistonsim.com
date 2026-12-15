import DocArticle, { docMetadata } from '@/components/DocArticle'

const PATH = '/docs/physics/chen-flynn-friction-model/'
export const metadata = docMetadata(PATH)

export default function DocPage(): React.ReactElement {
  return <DocArticle path={PATH} />
}
