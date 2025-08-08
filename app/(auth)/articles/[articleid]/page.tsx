'use client'

import React, {use} from 'react'
import Link from 'next/link'

interface Props {
  params: Promise<{ articleid: string }>;
  searchParams: Promise<{ lang: 'en' | 'ar' | 'fr' }>;
}
const NewsArticle = ({params, searchParams}: Props) => {
    const {articleid} = use(params);
    const { lang = 'en' } = use(searchParams);
  return (
    <div>
        <h1>News article id: {articleid}</h1>
        <p>Reading in language {lang }</p>

        <div>
            <Link href={`/articles/${articleid}?lang=en`}>English</Link>
            <Link href={`/articles/${articleid}?lang=es`}>Spanish</Link>
            <Link href={`/articles/${articleid}?lang=ar`}>Arabic</Link>
        </div>
    </div>
  )
}

export default NewsArticle