export default async function OrderProduct() {
    const hadnleClick = () => {
        console.log('Placing your order')
        router.push('/');
    }
    await new Promise((res) => {
        setTimeout(() => { res('intentional delay')}, 2000);
    })
    return (
        <>
            <h1>Order Product</h1>
        </>
    )
}