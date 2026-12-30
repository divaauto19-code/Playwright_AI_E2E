export class helper{

    static convertPriceToNumber(price:string):number{
        const cleanedPrice = price.replace(/[0-9.]/g,"")
        return Number(cleanedPrice)
    }

    static getProductDetails(){
        return{
            productName: "Mackbook",
            productQuantity: "1",
            productPrice: "$620"
        }
    }

    static getLoginDetails(){
        return{
            email: "pavanol@xyz.com",
            password: "test@123"
        }
    }

    
}

