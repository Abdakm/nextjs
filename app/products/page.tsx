import Link from "next/link"

const Page = () => {
  const data = [
    {number: 1},
    {number: 2},
    {number: 3},
    {number: 4},
    {number: 5},
  ]
  return (
    <>
      <div>Products Page</div>
      {data.map((product, index) => (
        <div key={index}>
          <Link href={`products/${product.number}`} >Product {product.number}</Link>
        </div>
      ))}
    </>
  )
}

export default Page