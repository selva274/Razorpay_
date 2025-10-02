import "../styles/Products.css"
import axios from 'axios'
import Razorpay from 'razorpay'
const Products = ({ products }) => {

    const checkoutHandler = async (amount) => {
        const { data: keyData } = await axios.get("api/v1/getkey")

        const { data: orderData } = await axios.post("/api/v1/payment/process", {
            amount
        })

        const options = {
            key:keyData.key,
            amount:orderData.amount,
            currency: 'INR',
            name: 'Selva Commerce',
            description: 'Initial Implementation',
            order_id: orderData.order.id,
            callback_url: '/api/v1/paymentVerification', // Your success URL
            prefill: {
                name: 'Kumar',
                email: 'kumar@gmail.com',
                contact: '9999999999'
            },
            theme: {
                color: '#F37254'
            },
        };
            const rzp = new window.Razorpay(options);
            rzp.open();
       
    }

    return (
        <div className="products-container">
            {products.map((item) => (
                <div key={item.id} className="product-card">
                    <h3>{item.title}</h3>
                    <p>Price <strong>{item.price}</strong></p>
                    <button onClick={() => checkoutHandler(item.price)}>Pay({item.price})/-</button>
                </div>
            ))
            }
        </div>
    )
}

export default Products