import { GET as getFeed } from '../feed.xml/route'

export async function GET() {
  return getFeed()
}
