import { blogPosts } from '@/lib/data';
import { BlogPostCard } from '@/components/blog-post-card';

export default function BlogPage() {
  return (
    <div className="bg-background">
      <div className="container py-12 md:py-16">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">Degustación y Cultura</h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Sumérgete en el mundo del jamón. Descubre su historia, aprende a cortarlo y encuentra el maridaje perfecto.
          </p>
        </header>

        <main>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogPostCard key={post.slug} post={post} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
