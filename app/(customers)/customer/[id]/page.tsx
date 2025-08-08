import React from 'react'
import { Metadata } from 'next';    

interface Props {
  params: Promise<{id : string}>;
}

export const generateMetadata = async ({params}: Props): Promise<Metadata> => {
  const { id } = await params;
  const title = new Promise((res) => {
    setTimeout(() => {
      res(`iPhone ${id}`);
    }, 100)
  })
  return {
    title: `Customer ${title}`
  }
}

const Page = async ({params} : {params: {id: string}}) => {
    const {id} = await params;
  return (
    <div>Customer Page {id}</div>
  )
}

export default Page