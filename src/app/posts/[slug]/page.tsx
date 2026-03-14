import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'
import Link from 'next/link'

// 获取文章路径
function getPostSlugs() {
  const postsDirectory = path.join(process.cwd(), 'posts')
  return fs.readdirSync(postsDirectory)
}

function getPostBySlug(slug: string) {
  const realSlug = slug.replace(/\.md$/, '')
  const postsDirectory = path.join(process.cwd(), 'posts')
  const fullPath = path.join(postsDirectory, `${realSlug}.md`)
  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  return { slug: realSlug, meta: data, content }
}

export async function generateStaticParams() {
  const slugs = getPostSlugs()
  return slugs
    .filter(slug => slug.endsWith('.md'))
    .map((slug) => ({
      slug: slug.replace(/\.md$/, ''),
    }))
}

export default async function Post({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { meta, content } = getPostBySlug(slug)
  
  const processedContent = await remark()
    .use(html)
    .process(content)
  const contentHtml = processedContent.toString()

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-20 px-8">
      <article className="max-w-2xl mx-auto">
        <Link 
          href="/" 
          className="text-blue-600 hover:underline mb-8 block"
        >
          ← 返回首页
        </Link>
        
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
            {meta.title}
          </h1>
          <p className="text-zinc-500">{meta.date}</p>
        </header>

        <div 
          className="prose prose-zinc dark:prose-invert max-w-none"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </article>
    </div>
  )
}
