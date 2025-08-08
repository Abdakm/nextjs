import { notFound, redirect } from "next/navigation";

function getRandomInt(count: number){
  return Math.floor(Math.random() * count);
}

const Page = async (
  {params}: 
  {params: Promise<{ id: string, id2: string }>}) => {
    const { id, id2 } = await params;
    if(parseInt(id2) >= 1000){
      // return notFound();
      redirect('/');
    }
    const random = getRandomInt(2);
    if(random === 1){
      throw new Error('Error loading review testing')
    }
    return (
    <div>Products {id} reviews {id2}</div>
  )
}

export default Page