"use client"
import React, { useState } from 'react'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { blogPosts } from '@/lib/blog-data'
import { Calendar, Clock, User } from 'lucide-react'

const ITEMS_PER_PAGE = 6

const BlogCard = ({ post }: { post: any }) => (
  <Card className="group hover:shadow-lg transition-all overflow-hidden"> 
  
    <CardHeader className="p-0">
      <img src={post.image} alt={post.title} className="aspect-video w-full object-cover rounded-t-xl group-hover:scale-105 transition-transform" />
    </CardHeader>
    <CardContent className="p-6">
      <div className="flex items-center gap-2 mb-3">
        <Badge variant="secondary" className="text-xs">{post.category}</Badge>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
        </div>
      </div>
      <CardTitle className="text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors">{post.title}</CardTitle>
      <p className="text-muted-foreground text-sm line-clamp-3 mb-4">{post.excerpt}</p>
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</div>
        <div className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</div>
      </div>
    </CardContent>
    <CardFooter className="p-6 pt-0">
      <div className="flex flex-wrap gap-1">
        {post.tags.slice(0, 3).map((tag: string) => <Badge key={tag} variant="outline" className="text-xs">{tag}</Badge>)}
        {post.tags.length > 3 && <Badge variant="outline" className="text-xs">+{post.tags.length - 3}</Badge>}
      </div>
    </CardFooter>
  </Card>
)

function BlogGrid() {
  const [visibleItems, setVisibleItems] = useState(ITEMS_PER_PAGE)
  const displayedPosts = blogPosts.slice(0, visibleItems)
  const hasMore = visibleItems < blogPosts.length

  return (
    <div className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedPosts.map(post => <BlogCard key={post.id} post={post} />)}
      </div>
      {hasMore && (
        <div className="flex justify-center">
          <Button onClick={() => setVisibleItems(prev => prev + ITEMS_PER_PAGE)} variant="outline" size="lg" className="px-8">
            Load More Posts
          </Button>
        </div>
      )}
      {!hasMore && blogPosts.length > ITEMS_PER_PAGE && (
        <div className="text-center text-muted-foreground">
          <p>You've reached the end of the blog posts.</p>
        </div>
      )}
    </div>
    </div>
  )
}

export default BlogGrid