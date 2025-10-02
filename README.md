# RazorPay Integretion with Crypto Verification
## Intro

Helo, I create this repo for Enhancing the knowledge in payment System 

Clone this repo and Create Pull pull Request


## Connect FrontEnd & BackEnd

```bash
### vite.config.js
export default defineConfig({
  plugins: [react()],
  server:{
    proxy:{
      '/api':{
        target:'http://localhost:8000',
        changeOrigin:true,
        secure:false
      }
    }
  }
})

```
## Crypto Verification 
```bash
 const {razorpay_payment_id,razorpay_order_id,razorpay_signature}=req.body
    const body=razorpay_order_id +"|"+razorpay_payment_id
    const expectedsign=crypto.createHmac("sha256",process.env.RAZORPAY_API_SECRET).update(body.toString()).digest("hex");
    
    const isAuthentic=expectedsign===razorpay_signature;

    if(isAuthentic){
        return res.redirect(`http://localhost:5173/paymentSuccess?reference=${razorpay_payment_id}`)
    }else{
        res.status(404).json({
            success:false
        })
    }
```

## Config 
```md
PORT=8000   
RAZORPAY_API_KEY="razorpay_api_key"
RAZORPAY_API_SECRET="razorpay_secret_key"
```

## Installation
```bash
git clone "This repo link"
cd Razorpay_
npm i
cd frontend
npm i
```

### ⚙️ Libraries in BackEnd
```md 
"crypto"
"dotenv"
"express"
"nodemon"
"razorpay"
```


### ⚙️ Libraries in FrontEnd
```md 
 "@tailwindcss/vite"
 "axios"
 "react"
 "react-dom"
 "react-router-dom"
 "tailwindcss"
```

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## Thankyou