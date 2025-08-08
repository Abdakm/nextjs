interface Props {
    params: Promise<{id: string}>;
}

const Page = async ( {params}: Props ) => {
    const { id } = await params;
    return (
        <div>Products {id} Reviews page</div>
    )
}

export default Page