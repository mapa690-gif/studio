import Image from 'next/image';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';

type BlogPostPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    notFound();
  }

  const image = PlaceHolderImages.find((img) => img.id === post.imageId);

  return (
    <article className="bg-background">
      <div className="container max-w-4xl py-12 md:py-20">
        <header className="mb-8">
          <p className="text-sm text-muted-foreground mb-2">
            Publicado el {new Date(post.publishedDate).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
          <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary leading-tight">
            {post.title}
          </h1>
        </header>

        {image && (
          <div className="relative aspect-video w-full mb-8 rounded-lg overflow-hidden shadow-lg">
            <Image
              src={image.imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
              priority
            />
          </div>
        )}

        <div className="prose prose-lg lg:prose-xl max-w-none text-foreground font-body">
          <p className="lead text-xl text-muted-foreground">{post.excerpt}</p>
          {post.content.split('\n').map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
