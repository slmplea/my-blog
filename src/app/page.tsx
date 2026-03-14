import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import Link from 'next/link'

// 获取博客文章列表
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

function getAllPosts() {
  const slugs = getPostSlugs()
  const posts = slugs
    .filter(slug => slug.endsWith('.md'))
    .map((slug) => getPostBySlug(slug))
    .sort((post1, post2) => (post1.meta.date > post2.meta.date ? -1 : 1))
  return posts
}

export default function Home() {
  const posts = getAllPosts()

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black py-20 px-8">
      <div className="max-w-2xl mx-auto">
        <header className="mb-16">
          <h1 className="text-4xl font-bold text-black dark:text-white mb-4">
            我的博客
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            记录学习、生活和思考
          </p>
        </header>

        <div className="space-y-8">
          {posts.map((post) => (
            <article key={post.slug} className="border-b border-zinc-200 dark:border-zinc-800 pb-8">
              <Link href={`/posts/${post.slug}`} className="block group">
                <h2 className="text-2xl font-semibold text-black dark:text-white group-hover:text-blue-600 transition-colors">
                  {post.meta.title}
                </h2>
                <p className="text-sm text-zinc-500 mt-2 mb-3">
                  {post.meta.date}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400">
                  {post.meta.description}
                </p>
              </Link>
            </article>
          ))}
        </div>

        <footer className="mt-20 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center text-zinc-500 text-sm">
          <p>Powered by Next.js + Vercel</p>
        </footer>
      </div>
    </div>
  )
}
